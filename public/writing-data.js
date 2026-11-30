import {guideSentenceSetsV1} from './sentence-guide-072-091.js';
import {writingRefreshA} from './writing-tests-refresh-a.js';
import {writingRefreshB} from './writing-tests-refresh-b.js';
import {writingRefreshC} from './writing-tests-refresh-c.js';
import {writingRefreshD} from './writing-tests-refresh-d.js';
import {november23Discussions} from './writing-discussion-original-20261123.js';
import {nextEmailTasks} from './writing-email-next-021-031.js';
import {additionalEmailTasks} from './writing-email-more-20261119.js';
import {november22Discussions} from './writing-discussion-original-20261122.js';
import {originalDiscussionTasks} from './writing-discussion-original-20261119.js';
import {gradeSentence as gradePracticeOrder} from './sentence-layout.js';
import {writingTestAdditions} from './writing-tests-expansion.js';
import {reviseWritingTest} from './writing-test-revisions.js';
import {emailExpansionA} from './writing-email-001-020.js';
import {originalEmails} from './writing-email-original-20261110.js';
import {novemberEmails} from './writing-email-original-20261113.js';
import {november17Emails,retainedEmailIds} from './writing-email-original-20261117.js';
import {conciseEmailTasks,retainedNovember17EmailIds} from './writing-email-original-20261119.js';
import {discussionExpansionA} from './writing-discussion-001-020.js';
import {emailExpansionB} from './writing-email-021-040.js';
import {discussionExpansionB} from './writing-discussion-021-040.js';
import {emailExpansionC} from './writing-email-041-060.js';
import {discussionExpansionC} from './writing-discussion-041-060.js';
import {emailExpansionD} from './writing-email-061-080.js';
import {discussionExpansionD} from './writing-discussion-061-080.js';
import {emailExpansionE} from './writing-email-081-100.js';
import {discussionExpansionE} from './writing-discussion-081-100.js';
import {sentenceTestsV3} from './sentence-tests-v3.js';
import {sentenceSets,archivedSentenceSets,legacySentenceSets} from './sentence-sets.js';
import {tomorrowSentenceSets} from './sentence-tomorrow-035-044.js';
import {novemberOriginalSentenceSets} from './sentence-original-045-054.js';
// Original Wordwise material. The linked third-party questions were studied for
// task structure and language demands, not copied, redistributed or used to train a model.
export const WRITING_RULES={sentenceSeconds:360,emailSeconds:420,discussionSeconds:600,totalSeconds:1380,sentenceItems:10,totalRaw:20,discussionRecommendedWords:100,source:'https://www.ets.org/pdfs/toefl/toefl-ibt-test-specifications-2026.pdf',rubric:'https://www.ets.org/content/dam/ets-org/pdfs/toefl/writing-rubrics.pdf',timingNote:'Email 7 ve Discussion 10 dakika resmî örneklerde belirtilir. Sentence 6 dakika, toplam 23 dakikanın kalanıdır ve bağımsız yayıncı örneklerinde de kullanılır.',note:'Özgün alıştırmalar; ETS tarafından kalibre edilmedi. Bazı cümlelerde kullanılmayan ek parçalar ve ortada sabit verilen sözcükler bulunur. Görev puanları bölümün resmî 1–6 puanı değildir.'};
export const writingSources=[
 {title:'ETS × Study.com — Official TOEFL Prep partnership',url:'https://www.ets.org/newsroom/toefl-studycom-partnership.html',type:'ETS tarafından doğrulanan hazırlık ortaklığı',note:'10 Kasım 2026: Study.com resmî hazırlık ortağı olarak doğrulandı. Diğer popüler hazırlık siteleri yalnızca popüler oldukları için ETS onaylı sayılmaz.'},
 {title:'Study.com — Write an Email Strategy',url:'https://study.com/academy/lesson/toefl-writing-write-an-email-strategy.html',type:'Resmî hazırlık ortağının açık ders açıklaması',note:'10 Kasım 2026: gelişim, dil ve sosyal uygunluk açıklamaları karşılaştırıldı. 1–5 özeti 0 bandını atlıyor; iletişim bilgisi ve örnek verme gibi stratejiler zorunlu puanlama kuralları değildir. Uygulamada ETS’nin tam 0–5 rubriği esas alınır. Kapalı puanlama motoruna erişilmedi.'},
 {title:'ETS · Writing task descriptions',url:'https://www.ets.org/toefl/test-takers/ibt/about/content/writing.html',type:'Resmî güncel format',note:'Üç görev ailesi ve ölçülen beceriler. 24 Ekim 2026 kontrolü; Integrated Writing içeren eski havuzlar bu sürüme alınmadı.'},
 {title:'ETS · 2026 Test Blueprint and Specifications',url:WRITING_RULES.source,type:'Resmî teknik kaynak',note:'10 cümle maddesi ve iki yazılı yanıt; 12 madde, 20 ham puan ve yaklaşık 23 dakika. Writing doğrusal yapıdadır.'},
 {title:'ETS · Writing Scoring Guide',url:WRITING_RULES.rubric,type:'Resmî değerlendirme ölçütü',note:'Email ve Academic Discussion için ayrı bütüncül 0–5 görev rubrikleri. İçerik geliştirme, dil kullanımı ve emailde sosyal uygunluk; boyutların basit ortalaması değildir.'},
 {title:'ETS · Full-Length Practice Test 1',url:'https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf',type:'Resmî 2026 örnek',note:'21 Ocak 2026 sonrası formata uygun kâğıt uyarlaması. Writing: 10 cümle, 1 email, 1 discussion. Örnekler bağlantıda; yerel havuza kopyalanmadı.'},
 {title:'ETS · Full-Length Practice Test 2',url:'https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-2.pdf',type:'Resmî 2026 örnek',note:'İkinci resmî kâğıt uyarlaması. 10 cümle, 1 email ve 1 discussion; email 7 dakika, discussion 10 dakika. Senaryo ve cevaplar kopyalanmadı.'},
 {title:'ETS · Writing Lesson Plans',url:'https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-lesson-plan-writing.pdf',type:'Resmî öğretmen kaynağı',note:'2025 telif tarihli olsa da yeni üç görevli formata yöneliktir. Cümle yapıları, email amaç/ton çalışmaları, discussion örnekleri; discussionda 100 kelime önerisi ve yazım denetimi bulunmaması incelendi.'},
 {title:'ETS · Teacher Resources Practice Test 2',url:'https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-2.pdf',type:'Resmî ek örnek kaynağı',note:'2026 görevleri için öğretmen örnek havuzu. Ayrı yayınlardaki tekrarlar benzersiz örnek sayısı diye toplanmadı; içerik yeniden dağıtılmadı.'},
 {title:'TST Prep · Free Writing Practice 2026',url:'https://media.tstprep.com/freebies/2026/toefl-writing-100-questions-freebie-2026.pdf',type:'Bağımsız yayıncı · açık örnek',note:'Dosya adında 100 yazsa da erişilen PDF 1–40 numaralı 30 Sentence, 5 Email ve 5 Discussion örneği içeriyor. Soru yapıları incelendi; sorular kopyalanmadı.'},
 {title:'Test Ninjas · Build a Sentence',url:'https://test-ninjas.com/toefl-practice-questions/build-a-sentence',type:'Bağımsız açık örnek',note:'24 özgün cümle örneği: dolaylı sorular, uyum ve bazen kullanılmayan parça. Yalnızca görev yapısı ve açıklama biçimi incelendi.'},
 {title:'Test Ninjas · Write an Email',url:'https://test-ninjas.com/toefl-practice-questions/write-an-email',type:'Bağımsız açık örnek',note:'6 senaryo, üç iletişim amacı, yedi dakikalık çalışma ve örnek cevaplar. Havuzumuza aktarılmadı.'},
 {title:'Test Ninjas · Academic Discussion',url:'https://test-ninjas.com/toefl-practice-questions/academic-discussion',type:'Bağımsız açık örnek',note:'6 öğretmen sorusu ve öğrenci görüşleri; aynı görüşü tekrar etmek yerine yeni gerekçe geliştirme yapısı incelendi.'},
 {title:'BestMyTest · Writing practice library',url:'https://www.bestmytest.com/toefl/writing',type:'Bağımsız dizin · kısmen erişilebilir',note:'Güncel üç görev ailesi ve açık örnek dizini incelendi. Sayfadaki 126 cümle bağlantısı, tamamının ücretsiz okunabildiği veya doğrulandığı anlamına gelmez; toplam doğrulanmış kaynak örneği sayısına katılmadı.'},
 {title:'Test Practice Lab · 2026 Writing sample',url:'https://testpracticelab.com/toefl-2026-writing-free-sample-test-for-score-80-5/',type:'Bağımsız açık örnek',note:'Cümle parçalarıyla kurma ve üç görevli deneme sunumu incelendi. Yayıncının seviye/puan iddiaları kalibrasyon olarak alınmadı.'}
];
let sentenceCounter=0;
const S=(id,context,prefix,parts,suffix,explanation)=>{const chunks=parts.split('|');if(!prefix&&['If','Although'].includes(chunks[0]))chunks[2]+=',';const answer=chunks.map((_,i)=>i);if(++sentenceCounter%3===0){const unused=['whom','whose','whichever'][Math.floor(sentenceCounter/3)%3];chunks.push(unused);explanation+=' Ek parça “'+unused+'” bu yapıya ait değildir; kullanılmaz.';}return {id,context,prefix,chunks,answer,suffix,explanation};};
const reasons={embedded:'Dolaylı soruda soru sözcüğünden sonra düz cümle sırası kullanılır; yardımcı fiil öznenin önüne geçmez.',perfect:'Present perfect yapısında have/has ile fiilin üçüncü hâli birlikte kullanılır; soru biçiminde yardımcı fiil öznenin önündedir.',relative:'İlgi cümlesi açıkladığı ismin hemen ardından gelir; yüklemin sayısı ana özneyle uyumlu olmalıdır.',conditional:'Koşul ve sonuç bölümlerinin zamanları birbiriyle uyumlu olmalı; if bölümünde gelecek anlamı için will kullanılmaz.',passive:'Edilgen yapıda be fiili ve fiilin üçüncü hâli gerekir; zamanı taşıyan yardımcı fiili doğru yere koy.',purpose:'Amaç bildiren to + fiil yapısı yapılan işin nedenini açıklar; özne ve asıl yüklem önce tamamlanır.',reported:'Aktarılan soru doğrudan soru sırasını korumaz; asked/wanted to know ardından düz cümle sırası gelir.',comparison:'Karşılaştırmada karşılaştırma sözcüğü ve than/as yapısı doğru eşleşmeli; karşılaştırılan iki öğe açık olmalı.',concession:'Although/despite gibi karşıtlık yapıları farklı dil bilgisel tamamlayıcılar alır; anlamca karşıt iki bilgi bağlanır.',agreement:'Yüklemi en yakındaki kelimeye göre değil, öznenin asıl ismine göre seç; cümleyi tam bir yapı olarak oku.'};
const rows=[
 [
 ['I cannot find the booking page for the presentation rooms.','Could you tell me','where|the new booking page|is|listed','?',reasons.embedded],
 ['Our project proposal is due this afternoon.','','Have|all the team members|checked|the final version','?',reasons.perfect],
 ['Was the student guide helpful during orientation?','The guide','who|welcomed us|at the entrance|answered|every question','.',reasons.relative],
 ['The printer may run out of paper before we finish.','','If|the tray|is empty|we|can use|the machine upstairs','.',reasons.conditional],
 ['Why can nobody open the project folder?','The access settings','have been|changed|by|the course coordinator','.',reasons.passive],
 ['Why did you reserve the small meeting room?','I reserved it','to give|our new members|a quiet place|to practise','.',reasons.purpose],
 ['What did the supervisor ask during your meeting?','She asked','whether|we|had included|the survey results','.',reasons.reported],
 ['Is the revised plan easier to follow?','The new schedule','is|much clearer|than|the version|we received yesterday','.',reasons.comparison],
 ['Did the rain prevent your campus tour?','','Although|the paths|were wet|the visitors|completed|the entire route','.',reasons.concession],
 ['How much furniture will we need for the display?','','Each|of the display areas|needs|a table|and two chairs','.',reasons.agreement]
 ],
 [
 ['I missed the briefing about borrowing recording equipment.','Do you know','how long|students|can keep|the microphones','?',reasons.embedded],
 ['The digital archive looks larger than it did last month.','The volunteers','have|added|several new interviews|to the collection','.',reasons.perfect],
 ['Which building contains the old newspaper collection?','It is in the building','that|stands|beside|the main library','.',reasons.relative],
 ['Will we be able to record in the hall tomorrow?','','If|the rehearsal|finishes on time|we|will have|an hour to record','.',reasons.conditional],
 ['Where can I see the original photographs?','The photographs','are|kept|in a room|with controlled lighting','.',reasons.passive],
 ['Why are you using headphones while editing?','I use them','to notice|small differences|in|the sound quality','.',reasons.purpose],
 ['What did the archivist want to find out?','He wanted to know','which recordings|we|had already|transcribed','.',reasons.reported],
 ['Should I submit the audio file or a written transcript?','A transcript','is|easier to search|than|an audio recording','.',reasons.comparison],
 ['Was every interview equally useful?','','Although|some interviews|were brief|they|provided|valuable local details','.',reasons.concession],
 ['Are the old files easy to identify?','','The label|on each of the boxes|shows|the date|of the recording','.',reasons.agreement]
 ],
 [
 ['The shuttle stop near my building has moved.','Can you explain','why|the shuttle|no longer stops|outside the gym','?',reasons.embedded],
 ['Do we still need to print the route maps?','','Has|the transport office|sent|the updated maps|to everyone','?',reasons.perfect],
 ['Which driver should I ask about the lost bag?','Speak to the driver','who|was working|on the evening route|last Friday','.',reasons.relative],
 ['The bus might arrive after our class begins.','','If|the bus|is delayed|I|will send|the instructor a message','.',reasons.conditional],
 ['Can people still leave bicycles beside the entrance?','The bicycle stands','have been|moved|to|the covered courtyard','.',reasons.passive],
 ['Why did you leave so early for the station?','I left early','to allow|enough time|for|the roadworks','.',reasons.purpose],
 ['What did the passenger ask you?','She asked','where|she|could change|to the northbound service','.',reasons.reported],
 ['Is cycling always the fastest choice?','Walking across the campus','can be|quicker|than|waiting for a shuttle','.',reasons.comparison],
 ['Did the new route solve the traffic problem?','','Although|the route|is longer|it|avoids|the busiest junction','.',reasons.concession],
 ['Why does the service stop so often?','','The number|of passengers|increases|during|the lunch break','.',reasons.agreement]
 ],
 [
 ['I would like to join the evening pottery class.','Do you know','whether|there|are|any places left','?',reasons.embedded],
 ['The instructor says the safety handout is essential.','','Have|you|read|the handout|before choosing your tools','?',reasons.perfect],
 ['Which assistant can explain the glazing process?','The assistant','who|prepared|these samples|can demonstrate|the technique','.',reasons.relative],
 ['Can I take my finished bowl home today?','','If|the glaze|has dried|you|can collect|your bowl after class','.',reasons.conditional],
 ['Why are the shelves in the studio numbered?','Each shelf','is|assigned|to|a different course group','.',reasons.passive],
 ['What is the purpose of the small test pieces?','We use them','to compare|the colours|before|glazing the larger objects','.',reasons.purpose],
 ['Did the teacher ask about your previous experience?','She asked','whether|I|had ever|used a pottery wheel','.',reasons.reported],
 ['Which material is more suitable for beginners?','This clay','is|less difficult|to shape|than|the darker kind','.',reasons.comparison],
 ['Was your first attempt successful?','','Although|the edges|were uneven|the bowl|remained|surprisingly strong','.',reasons.concession],
 ['Do the materials need special storage?','','Every container|of wet clay|has|a lid|to prevent drying','.',reasons.agreement]
 ],
 [
 ['I cannot work out which articles we should read first.','Could you tell me','which chapter|the lecturer|has recommended|for tomorrow','?',reasons.embedded],
 ['The reading group is meeting on Thursday.','We','have|already discussed|three chapters|of the novel','.',reasons.perfect],
 ['Which edition should I borrow?','Choose the edition','that|contains|the author’s notes|at the end','.',reasons.relative],
 ['I might not finish the book before the meeting.','','If|you|read the introduction|you|will understand|the main argument','.',reasons.conditional],
 ['Why can I not borrow that copy?','The only remaining copy','has been|reserved|for|use in the reading room','.',reasons.passive],
 ['Why did you make a list of unfamiliar expressions?','I made the list','to review|new vocabulary|without|rereading every page','.',reasons.purpose],
 ['What did your classmate ask about the story?','He asked','why|the narrator|had left|the village','.',reasons.reported],
 ['Did the review help you understand the novel?','The original text','was|more subtle|than|the short review|suggested','.',reasons.comparison],
 ['Did everyone enjoy the ending?','','Although|several readers|disliked the ending|they|appreciated|the unusual narration','.',reasons.concession],
 ['Who will lead the conversation?','','One|of our visiting researchers|has agreed|to lead|the discussion','.',reasons.agreement]
 ],
 [
 ['The new cafeteria menu does not list every ingredient.','Can you tell me','whether|the vegetable soup|contains|any dairy products','?',reasons.embedded],
 ['We need to send our comments about the meal plan.','','Have|the residents|completed|the dining survey|yet','?',reasons.perfect],
 ['Which student should I contact about the food event?','Contact the student','who|coordinates|the cooking club|on Fridays','.',reasons.relative],
 ['Can we use the kitchen for our demonstration?','','If|the manager|approves our request|we|can prepare|the ingredients there','.',reasons.conditional],
 ['Why are the labels on the containers different?','The ingredients','are|listed|in order|of their weight','.',reasons.passive],
 ['Why have you put the samples into separate dishes?','I separated them','to prevent|the flavours|from mixing|before the tasting','.',reasons.purpose],
 ['What did the chef ask before the workshop?','He asked','how many participants|would need|an alternative|to wheat flour','.',reasons.reported],
 ['Which dish uses less energy to prepare?','A cold salad','requires|less cooking time|than|a baked dish','.',reasons.comparison],
 ['Was the new recipe popular?','','Although|the recipe|used fewer spices|most students|enjoyed|its fresh flavour','.',reasons.concession],
 ['Is anyone responsible for checking the labels?','','Each|of the kitchen assistants|checks|the storage labels|before leaving','.',reasons.agreement]
 ],
 [
 ['The exhibition application has several different deadlines.','Do you know','when|the selection panel|will announce|its decision','?',reasons.embedded],
 ['We are waiting for the final version of the poster.','The designer','has|sent|two revised drafts|to the exhibition team','.',reasons.perfect],
 ['Where should we place the sculpture?','Use the platform','that|faces|the main entrance|to the gallery','.',reasons.relative],
 ['Can visitors take photographs during the exhibition?','','If|a work|has a permission label|visitors|may take|photographs of it','.',reasons.conditional],
 ['Why is the gallery closed this morning?','The lighting','is being|adjusted|for|the next exhibition','.',reasons.passive],
 ['Why did you shorten the description beside your painting?','I shortened it','to make|the main idea|clearer|to visitors','.',reasons.purpose],
 ['What did the curator ask about your installation?','She asked','how|the different materials|had been|connected','.',reasons.reported],
 ['Will the smaller labels be readable?','The larger type','is|much easier|to read|than|the decorative script','.',reasons.comparison],
 ['Did the technical problem cancel the opening?','','Although|the projector|stopped working|the artists|continued|the discussion','.',reasons.concession],
 ['Who looks after the displayed objects?','','A team|of trained volunteers|is|responsible for|the display area','.',reasons.agreement]
 ],
 [
 ['The planting workshop has changed its location.','Could you explain','where|the group|is supposed|to meet','?',reasons.embedded],
 ['Can we start planting the seeds now?','','Have|all the volunteers|filled|their trays|with soil','?',reasons.perfect],
 ['Which plants will tolerate the shaded corner?','Choose the plants','that|grow well|without|direct afternoon sunlight','.',reasons.relative],
 ['It may be too cold for the seedlings tonight.','','If|the temperature|falls below five degrees|we|will move|the trays indoors','.',reasons.conditional],
 ['Why are the tools arranged on the bench?','They','have been|cleaned|and|checked for damage','.',reasons.passive],
 ['Why did you put signs beside the beds?','We added signs','to help|new volunteers|identify|the young plants','.',reasons.purpose],
 ['What did the garden coordinator ask?','He asked','whether|we|had watered|the eastern beds','.',reasons.reported],
 ['Should we water the plants at noon?','Watering in the evening','can be|more effective|than|watering in strong sunlight','.',reasons.comparison],
 ['Did the dry weather ruin the project?','','Although|rainfall|was unusually low|the garden|produced|a useful harvest','.',reasons.concession],
 ['Why does that bed need a new label?','','The name|of the plant variety|is missing|from|the sign','.',reasons.agreement]
 ],
 [
 ['The students want a place to repair broken household items.','Can you tell me','what equipment|the repair workshop|will provide','?',reasons.embedded],
 ['Are we ready to test the repaired lamp?','The technician','has|checked|all the connections|inside the base','.',reasons.perfect],
 ['Who can help me use the sewing machine?','The volunteer','who|repairs|damaged clothing|will be here|after lunch','.',reasons.relative],
 ['What happens if the device cannot be repaired?','','If|the repair|is impossible|we|will explain|the recycling options','.',reasons.conditional],
 ['Why is the door to the workshop locked?','The tools','must be|inspected|before|the session begins','.',reasons.passive],
 ['Why did you photograph the broken hinge?','I took a photograph','to show|the supplier|which replacement part|we need','.',reasons.purpose],
 ['What did the visitor ask about the repair?','She wanted to know','whether|the replacement battery|would fit|her older model','.',reasons.reported],
 ['Is replacing the whole device the cheapest solution?','Repairing a small component','is often|less expensive|than|buying a new device','.',reasons.comparison],
 ['Was the workshop useful despite the delay?','','Although|the spare parts|arrived late|the volunteers|fixed|several appliances','.',reasons.concession],
 ['Do all the instruments require the same care?','','Each|of these measuring instruments|requires|a separate|protective case','.',reasons.agreement]
 ],
 [
 ['I want to help with the town’s historical survey.','Do you know','how|new volunteers|can register|for the project','?',reasons.embedded],
 ['Is there enough information for the walking map?','We','have|identified|several previously unmarked buildings|near the river','.',reasons.perfect],
 ['Which researcher will give the introductory talk?','The researcher','who|studied|the old railway station|will introduce|the project','.',reasons.relative],
 ['Can I bring a family photograph to the interview?','','If|you|bring the original photograph|we|can make|a digital copy','.',reasons.conditional],
 ['Why are some street names missing from the map?','Those names','have not been|confirmed|by|the archive team','.',reasons.passive],
 ['Why did you speak to several former residents?','I interviewed them','to compare|different memories|of|the same neighbourhood','.',reasons.purpose],
 ['What did the local historian ask about your notes?','She asked','which sources|I|had used|to verify the dates','.',reasons.reported],
 ['Are personal memories always more reliable than records?','An official record','may be|more precise|about dates|than|a personal memory','.',reasons.comparison],
 ['Did you find the documents you were looking for?','','Although|the original files|were missing|a newspaper report|provided|some useful evidence','.',reasons.concession],
 ['How can I tell who wrote the account?','','The name|of the original author|appears|below|the title','.',reasons.agreement]
 ],
 [
 ['We need a room for our student radio interview.','Could you tell me','whether|the recording booth|is available|on Wednesday morning','?',reasons.embedded],
 ['The programme is almost ready for broadcast.','','Have|you|received|permission|to use the music','?',reasons.perfect],
 ['Which guest will discuss the community theatre?','The guest','who|directed|last month’s production|will join us|at noon','.',reasons.relative],
 ['What will we do if the guest cannot come to the studio?','','If|she|cannot travel|we|will record|the interview remotely','.',reasons.conditional],
 ['Why can I not listen to the draft recording?','The file','is being|uploaded|to|the shared folder','.',reasons.passive],
 ['Why did you send the guest the questions in advance?','I sent them','to give|her|time|to prepare specific examples','.',reasons.purpose],
 ['What did the producer want to know?','He asked','how much time|we|had allowed|for the final interview','.',reasons.reported],
 ['Is the first version suitable for broadcast?','The edited version','sounds|more natural|than|the original recording','.',reasons.comparison],
 ['Was the interview difficult to arrange?','','Although|the guest|had a busy schedule|she|agreed|to a short interview','.',reasons.concession],
 ['Will the programme include student opinions?','','A selection|of student comments|will be|included|in the final programme','.',reasons.agreement]
 ],
 [
 ['I would like to enter the student research competition.','Do you know','what information|the application form|requires|from each team','?',reasons.embedded],
 ['Are you ready to explain your experiment?','Our group','has|prepared|a short demonstration|for the judging panel','.',reasons.perfect],
 ['Which supervisor will advise us?','The supervisor','who|specialises in|water quality|has offered|to help','.',reasons.relative],
 ['Can we present before all the results are available?','','If|the analysis|is incomplete|we|can describe|our preliminary findings','.',reasons.conditional],
 ['Why does the chart look different?','The data','have been|organised|into|three age groups','.',reasons.passive],
 ['Why did you repeat the measurement?','We repeated it','to check|whether|the first reading|was accurate','.',reasons.purpose],
 ['What did the judge ask after your presentation?','She asked','why|we|had chosen|that particular method','.',reasons.reported],
 ['Which graph is easier for a general audience to understand?','The bar chart','is|less confusing|than|the detailed table','.',reasons.comparison],
 ['Did the failed trial stop your work?','','Although|the first trial|produced no clear result|the team|improved|the procedure','.',reasons.concession],
 ['How often should we inspect the sensors?','','The accuracy|of these sensors|depends|on|regular maintenance','.',reasons.agreement]
 ],
 [
 ['I want to attend the language exchange after class.','Can you tell me','which room|the organisers|have booked|for the meeting','?',reasons.embedded],
 ['Do the beginners know the topic for this week?','','Has|the coordinator|shared|the discussion topics|with them','?',reasons.perfect],
 ['Who will help the new participants?','The volunteers','who|speak|both languages|will welcome|the newcomers','.',reasons.relative],
 ['Can I still attend if I arrive late?','','If|you|miss the introduction|a volunteer|will explain|the activity','.',reasons.conditional],
 ['Why are the tables numbered?','Each table','has been|assigned|a different|conversation topic','.',reasons.passive],
 ['Why did you print photographs for the activity?','I brought them','to encourage|participants|to describe|familiar situations','.',reasons.purpose],
 ['What did the new student ask you?','He asked','whether|he|needed|to register in advance','.',reasons.reported],
 ['Is talking to a partner useful for pronunciation?','A short conversation','can be|more motivating|than|repeating a list of words','.',reasons.comparison],
 ['Were the beginners able to participate?','','Although|their vocabulary|was limited|they|shared|some interesting experiences','.',reasons.concession],
 ['Will every table have a leader?','','One|of the trained volunteers|will sit|at|each table','.',reasons.agreement]
 ],
 [
 ['The sports centre has introduced a new booking system.','Do you know','how far in advance|members|can reserve|a court','?',reasons.embedded],
 ['The swimming competition begins tomorrow.','The staff','have|checked|the timing equipment|in every lane','.',reasons.perfect],
 ['Which instructor teaches the beginner class?','The instructor','who|wears|a green badge|leads|the beginner sessions','.',reasons.relative],
 ['Can we play outside if the weather changes?','','If|the rain|continues|we|will move|the session indoors','.',reasons.conditional],
 ['Why is one of the courts unavailable?','The surface','is being|repaired|after|last week’s storm','.',reasons.passive],
 ['Why did you add a warm-up period to the timetable?','We added it','to help|the players|prepare|for the activity','.',reasons.purpose],
 ['What did the instructor ask before the first lesson?','She asked','whether|any participants|had|previous experience','.',reasons.reported],
 ['Should beginners use the heavier equipment?','The lighter version','is|more comfortable|for beginners|than|the professional model','.',reasons.comparison],
 ['Did the team enjoy the new practice format?','','Although|the exercises|were demanding|the players|found|them useful','.',reasons.concession],
 ['Is the evening class always crowded?','','The number|of evening participants|has increased|since|the fees were reduced','.',reasons.agreement]
 ],
 [
 ['Our club would like to organise a weekend visit to the coast.','Could you tell me','whether|the visitor centre|will be open|on Sunday','?',reasons.embedded],
 ['We need to know how many people will join the trip.','','Have|all the participants|confirmed|their travel arrangements','?',reasons.perfect],
 ['Which path should we take from the station?','Follow the path','that|runs|along|the eastern side of the harbour','.',reasons.relative],
 ['What happens if the afternoon ferry is cancelled?','','If|the ferry|does not operate|we|will return|by bus','.',reasons.conditional],
 ['Why are the group tickets not ready yet?','The booking','has not been|confirmed|by|the travel office','.',reasons.passive],
 ['Why did you contact the visitor centre beforehand?','I contacted it','to find out|which facilities|would be available|to our group','.',reasons.purpose],
 ['What did the trip leader ask about your reservation?','He asked','whether|I|had requested|an accessible room','.',reasons.reported],
 ['Which journey involves fewer changes?','The direct bus','is|more convenient|than|the train connection','.',reasons.comparison],
 ['Did the high wind spoil the visit?','','Although|the boat tour|was cancelled|we|enjoyed|the coastal museum','.',reasons.concession],
 ['Should we check all the ticket details?','','Each|of the group tickets|includes|a seat reservation|for the return journey','.',reasons.agreement]
 ]
];
const practiceRows=[
 ['My seminar will take place in a different building next week.','Do you know','where|the new classroom|is located','?',reasons.embedded],
 ['We should send the invitation before the end of today.','','Has|the club secretary|checked|the guest list','?',reasons.perfect],
 ['Did the helper at the welcome desk answer your question?','The helper','who|was standing|beside the lift|gave me|a clear explanation','.',reasons.relative],
 ['There may not be enough chairs for the visitors.','','If|more visitors|arrive|we|can bring|chairs from the next room','.',reasons.conditional],
 ['Why is the online catalogue unavailable?','The catalogue','is being|updated|with|the latest entries','.',reasons.passive],
 ['Why did you turn off the notifications on your phone?','I turned them off','to concentrate|on|the final part|of my assignment','.',reasons.purpose],
 ['What did the receptionist ask when you arrived?','She asked','whether|I|had brought|my appointment letter','.',reasons.reported],
 ['Which version of the map should we keep?','The revised map','is|more accurate|than|the one printed last year','.',reasons.comparison],
 ['Was the repair completed before the lesson?','','Although|the technician|arrived early|the repair|took|several hours','.',reasons.concession],
 ['Does everyone need to bring identification?','','Each|of the visitors|must show|a valid|identity card','.',reasons.agreement],
 ['I need help finding a suitable journal for my article.','Could you explain','how|the library staff|can help|with this search','?',reasons.embedded],
 ['The department asked us to check the equipment list.','We','have|already replaced|the damaged cables|in the laboratory','.',reasons.perfect],
 ['Who will explain the new software?','A trainer','who|uses|the software every day|will lead|the demonstration','.',reasons.relative],
 ['Can we request a different presentation time?','','If|the organisers|receive our request today|they|may change|the schedule','.',reasons.conditional],
 ['Why are several pages missing from the handout?','The missing pages','will be|uploaded|to|the course website','.',reasons.passive],
 ['Why did you attach a receipt to the form?','I attached it','to show|the office|when|the payment was made','.',reasons.purpose],
 ['What did the interviewer want to know?','He asked','how long|I|had been studying|environmental science','.',reasons.reported],
 ['Is it worth asking someone else to read the draft?','A fresh reader','may notice|more errors|than|the writer does','.',reasons.comparison],
 ['Was the optional session useful?','','Although|only a few students|attended|the tutor|answered|several important questions','.',reasons.concession],
 ['Will the photographs be included in the report?','','A selection|of recent photographs|will appear|in|the final appendix','.',reasons.agreement],
 ['I cannot see the deadline on the notice.','Can you tell me','when|applications|have to be submitted','?',reasons.embedded],
 ['The laboratory tour starts in a few minutes.','','Have|the visitors|put|their bags|in the lockers','?',reasons.perfect],
 ['Which tutor should I contact about the assignment?','Ask the tutor','who|gave|last week’s lecture|on urban design','.',reasons.relative],
 ['The last train leaves soon after the performance.','','If|the performance|ends late|we|will take|a taxi to the station','.',reasons.conditional],
 ['Why is the information board blank?','The notices','have been|removed|while|the board is being painted','.',reasons.passive],
 ['Why did you rearrange the furniture?','I moved the tables','to create|more space|for|the group activity','.',reasons.purpose],
 ['What did your partner ask about the results?','She wanted to know','why|the two groups|had produced|different answers','.',reasons.reported],
 ['Should I send the whole file as an attachment?','A link to the folder','is|easier to update|than|a separate attachment','.',reasons.comparison],
 ['Did the lack of funding stop the event?','','Although|the budget|was small|the organisers|arranged|a successful exhibition','.',reasons.concession],
 ['Does the first paragraph explain the main result?','','The purpose|of the opening paragraph|is|to summarise|the central finding','.',reasons.agreement]
];
const emails=[
 ['Shared Project Room','You are coordinating a small student design team. You booked Room C for a model-building session on Friday, but the booking calendar now lists a staff meeting at the same time. Your team needs a room with large tables and power outlets before Monday’s presentation. Write to the facilities coordinator.','Ms. Rivera, facilities coordinator','Conflicting booking for Room C',['Describe the booking conflict and why it affects your team.','Explain which room features you need and suggest an alternative arrangement.','Ask how and when the final room assignment will be confirmed.']],
 ['Transcript Corrections','You helped record an interview for the university’s local-history archive. The draft transcript changes the name of a street and leaves out a sentence in which the speaker corrects an earlier statement. The archive team plans to upload it next week. Write to the archive supervisor.','Dr. Malik, archive supervisor','Corrections to interview transcript',['Identify the two problems in the draft transcript.','Explain why correcting them matters to future readers.','Offer a practical way to check the revised version before upload.']],
 ['Temporary Shuttle Stop','The campus shuttle stop outside your residence has been moved to an unlit street during road repairs. You finish an evening class after the library closes, and several students have difficulty finding the temporary stop. Write to the transport office.','Mr. Chen, transport coordinator','Information about the temporary shuttle stop',['Describe the difficulties students face at the temporary stop.','Suggest a realistic improvement during the road repairs.','Ask how students will be informed about further changes.']],
 ['Workshop Materials','You registered for a weekend craft workshop that advertised materials as included. An email now asks participants to bring several specialist items. You do not own those items and cannot buy them before the session. Write to the workshop organiser.','Ms. Patel, workshop organiser','Clarification about workshop materials',['Explain the difference between the advertisement and the latest email.','Describe how the change affects your ability to participate.','Ask for a suitable solution and confirm what you should bring.']],
 ['Book Group Access','Your reading group selected a book for next week, but every library copy is already on loan. The digital version is restricted to three users at a time. Some members have not been able to start reading. Write to the librarian who supports the group.','Mr. Okafor, subject librarian','Access to the reading group’s selected book',['Explain the access problem faced by the group.','Suggest one practical short-term option.','Ask what the group can do to avoid the same problem next month.']],
 ['Meal Label Information','You helped organise a student food fair. Several dishes arrived without ingredient labels, although contributors had been asked to provide them. The fair opens tomorrow and volunteers need clear instructions. Write to the event coordinator.','Ms. Brooks, food fair coordinator','Missing ingredient labels for tomorrow’s fair',['Describe the missing information and why it needs attention.','Propose a way to collect accurate ingredient details before opening.','Ask how volunteers should handle dishes whose ingredients remain unclear.']],
 ['Exhibition Delivery','You are submitting a model for a student exhibition. The courier informed you that delivery will be delayed until the morning after the installation deadline. The model takes only twenty minutes to set up, and you can attend in person. Write to the curator.','Dr. Laurent, exhibition curator','Request concerning a delayed exhibition model',['Explain the delivery delay and its effect on installation.','Propose an arrangement that would allow your model to be included.','Ask whether your proposal is acceptable and what you need to do next.']],
 ['Garden Water Schedule','You volunteer at a shared garden. The new watering rota assigns you two mornings when you are scheduled to work at your part-time job. You can volunteer on other mornings and help with record keeping from home. Write to the garden leader.','Ms. Kim, garden leader','Request to adjust the watering rota',['Explain your availability conflict.','Propose specific alternative contributions or times.','Ask the leader to confirm how the rota will be updated.']],
 ['Repair Session Registration','You registered to bring a broken desk lamp to a campus repair session. The confirmation describes it as a laptop repair, and the equipment list does not include electrical testing tools. You want to avoid bringing an item the volunteers cannot assess. Write to the organiser.','Mr. Bennett, repair session organiser','Correction to my repair session registration',['Correct the description of the item you plan to bring.','Explain what you need to know before attending.','Ask whether your appointment should be kept or changed.']],
 ['Historical Walk Route','Your group is preparing a public history walk. You discovered that the advertised route includes a footbridge that will be closed for maintenance on the event date. Two stops on the route are across the bridge. Write to the project coordinator.','Dr. Ahmed, history walk coordinator','Route change needed for the history walk',['Explain the closure and which part of the route it affects.','Suggest a revised route or another way to include the two stops.','Ask how the revised plan will be communicated to registered visitors.']],
 ['Radio Guest Briefing','You invited a local theatre director to a student radio programme. The published programme description says the interview will discuss ticket sales, but you agreed to focus on how the production was developed. The guest has noticed the difference. Write to the programme producer.','Ms. Santos, radio producer','Correction to the guest interview description',['Explain the difference between the agreed topic and the published description.','Describe why the difference may cause difficulties for the guest.','Suggest a correction and ask when it can be made.']],
 ['Research Poster File','Your research team submitted a poster to a student conference. The preview shows an older chart, although the file you uploaded contained the corrected chart. The print deadline is tomorrow. Write to the conference assistant.','Mr. Evans, conference assistant','Updated chart missing from poster preview',['Describe the problem in the preview and identify the correct file.','Explain why the chart needs to be replaced before printing.','Ask for confirmation that the revised poster will be used.']],
 ['Language Exchange Pairing','You joined a language exchange to practise speaking in short weekly meetings. Your assigned partner prefers to exchange written messages only. You respect that preference, but it does not match your main learning goal. Write to the programme coordinator.','Ms. Hassan, language exchange coordinator','Advice about my language exchange arrangement',['Explain your goal and the difficulty with the current arrangement.','Propose a respectful way to resolve the mismatch.','Ask what the coordinator recommends as the next step.']],
 ['Sports Class Booking','You paid for a beginner swimming course on Tuesday evenings. Your confirmation instead lists an advanced class on Thursday, when you have another commitment. There is a beginner session on Wednesday that you could attend. Write to the sports centre.','Mr. Davis, sports centre administrator','Correction to my swimming course booking',['Describe the booking error and the course you originally selected.','Explain why the listed session is unsuitable.','Request a suitable change and ask whether any further action is needed.']],
 ['Coastal Visit Meeting Point','You are helping lead a student coastal visit. The itinerary says the group meets at the north entrance of the station, but a message sent yesterday says the south entrance. Several participants will be arriving by different buses. Write to the trip leader.','Ms. Morgan, trip leader','Clarification of the station meeting point',['Identify the conflicting instructions.','Explain why one clear meeting point is important for the group.','Suggest how to correct the information and ask for confirmation.']],
 ['Library Study Session','You reserved a quiet library room for a group exam-review session. The library has announced that the room will be used for equipment installation that afternoon. Your group can meet at a different time, but two members need access to a large screen. Write to the librarian.','Ms. Foster, librarian','Alternative arrangement for our review session',['Explain which reservation is affected.','Describe the facilities your group needs and offer an alternative time.','Ask the librarian to confirm a suitable arrangement.']],
 ['Volunteer Training Documents','You signed up to assist at an international student welcome event. The training email links to a document you cannot open, and the event is in three days. You can attend the scheduled training, but you need the instructions in advance to prepare. Write to the volunteer manager.','Mr. Silva, volunteer manager','Access to the welcome-event training document',['Describe the problem with the training material.','Explain why you need access before the training session.','Ask for an accessible copy and clarify whether any preparation is required.']],
 ['Incorrect Workshop Certificate','You completed a weekend data-visualisation workshop. Your certificate has the wrong surname and lists only one of the two days you attended. You need a corrected copy for a scholarship application due next week. Write to the course administrator.','Ms. Wallace, course administrator','Request for a corrected workshop certificate',['Identify the errors on the certificate.','Explain why the correction is time-sensitive.','Ask what information is needed to issue the corrected version.']],
 ['Neighbourhood Event Invitation','Your student club is hosting a small exhibition of local photographs. A community group offered to bring visitors, but their suggested arrival time is just before the venue closes. You would like to welcome them at an earlier time or arrange a separate viewing. Write to the group leader.','Mr. Reed, community group leader','Arranging your group’s exhibition visit',['Thank the group for its interest and explain the timing problem.','Offer an alternative time or viewing arrangement.','Ask the leader to confirm the group’s preference and approximate size.']],
 ['Missing Equipment Return','You borrowed a camera and tripod for a class project and returned both at the equipment desk. An automated message now says the tripod is overdue. You kept the return receipt, which lists the camera but does not mention the tripod. Write to the equipment officer.','Ms. Torres, equipment officer','Question about a tripod return notice',['Explain what you borrowed and when you returned it.','Describe the evidence you can provide and its limitation.','Ask how the return record can be checked and corrected.']],
 ['Shortened Presentation Slot','You agreed to present a student club project at a campus event. Your original slot was twelve minutes, but the final schedule allows five. Your team can shorten the talk, although the live demonstration alone takes four minutes. Write to the event planner.','Mr. Lewis, event planner','Adjusting our presentation to the revised schedule',['Describe the change and how it affects your planned presentation.','Propose a practical way to adapt the talk or demonstration.','Ask the planner to confirm the preferred arrangement.']]
];
const discussions=[
 ['Shared Workspaces','Professor Elena Ruiz','Universities often provide rooms that student groups can reserve. Some students want these rooms to be assigned to particular clubs for an entire semester, while others prefer a shared booking system. Which approach would make better use of limited campus space? Explain your view.',
  ['Maya','Giving a club its own room creates continuity. Members can leave equipment in place and spend their time working instead of setting everything up again. A semester assignment also makes it easier for new members to find the group.'],
  ['Oliver','Shared booking is fairer because smaller or newer clubs may not have enough influence to obtain a permanent room. A room should be available to any group that has a genuine need at that time, rather than staying empty between one club’s meetings.']],
 ['Community Archives','Professor Daniel Mercer','A town has enough money to create one new historical collection. Should it prioritise interviews with current residents or the digitisation of older written records? Both can preserve valuable information, but resources are limited. Which should come first, and why?',
  ['Aisha','I would record interviews first. People’s memories of everyday life may never have been written down, and waiting could mean losing those accounts. Written documents can usually be digitised later if they are stored carefully.'],
  ['Noah','Digitising records should come first because it makes existing evidence easier for many people to use. Interviews are useful, but they are personal recollections that may be difficult to verify. A searchable archive can also guide better interviews in the future.']],
 ['Campus Transport','Professor Priya Nair','A university wants to reduce the number of students driving to campus. It can either lower shuttle fares or improve the frequency and reliability of the service. Which change is more likely to persuade students to use the shuttle? Support your position.',
  ['Lina','Lower fares would have the greatest effect because students often manage very limited budgets. Even a convenient service may remain unattractive if paying for it every day is expensive. A discounted semester pass could help students form a new habit.'],
  ['Ben','I would prioritise reliability. A cheap bus is not useful when it regularly makes someone late for class or work. Students who know exactly when they will arrive may be willing to pay a reasonable fare and leave their cars at home.']],
 ['Learning Practical Skills','Professor Hannah Cole','Many community centres offer short workshops in practical skills such as repairing clothes, cooking, or making objects. Should beginner courses focus on completing a useful item quickly, or on understanding the techniques even if no item is finished? Which is the better starting point?',
  ['Sofia','Finishing something useful gives beginners confidence. Taking a repaired bag or a simple meal home shows immediate progress and makes them more likely to practise again. The instructor can explain important techniques while the group works toward that result.'],
  ['Ethan','Understanding techniques should come first. A person who only follows steps to finish one object may struggle when a small detail changes. Slower practice with the basic methods can prepare learners to work independently on many future projects.']],
 ['Choosing Course Books','Professor Marcus Shaw','Some instructors assign one book for the whole class, while others let each student choose a book connected to the course topic. Which approach is more useful in a university course that includes discussion? Explain your reasoning.',
  ['Amira','A common book gives everyone a shared foundation. Students can compare interpretations of the same passages and notice details they missed. The instructor can ask deeper questions without spending much time explaining several different works.'],
  ['Lucas','Choice can make students more engaged because they can connect the course with their own interests. Discussions do not have to depend on identical reading. Students could compare how different books address one common question and learn about material they did not choose.']],
 ['Reducing Food Waste','Professor Sara Ibrahim','A campus dining service wants to reduce food waste. One proposal is to serve smaller default portions and allow free second servings. Another is to keep the current portions and display information about waste. Which approach would you recommend, and why?',
  ['Chloe','Smaller default portions change behaviour without requiring every diner to study a sign. Students who need more food could still get it, while people with smaller appetites would not automatically receive too much. The policy would make wasting less food the easier choice.'],
  ['Mateo','Information is more respectful of individual needs. A smaller serving may create long queues for seconds or leave students rushing between classes without enough time to eat. Clear information could encourage people to ask for an appropriate portion themselves.']],
 ['Student Exhibitions','Professor Julia Wang','When universities organise exhibitions of student work, should they select only the strongest finished projects or include a wider range of work that shows different stages of learning? What should the main purpose of such an exhibition be?',
  ['Grace','An exhibition should show the strongest finished projects. Visitors may have little time, and carefully selected work can communicate what students are capable of achieving. Seeing an impressive result can also motivate other students to improve their own projects.'],
  ['Arjun','A wider range would make the learning process more visible. Students often learn from seeing how an idea developed or how a difficulty was solved. If only polished projects are displayed, beginners might mistakenly assume that successful work appears perfect from the start.']],
 ['Shared Gardens','Professor Thomas Bell','Some neighbourhoods create gardens where residents grow food together. Should the harvested food be divided according to the hours each person worked, or shared equally among all registered participants? Which system is more likely to sustain the project?',
  ['Nora','Dividing the food according to work would encourage participation. People are more likely to return when they see a clear link between their effort and the result. It may also prevent a small number of volunteers from doing most of the difficult tasks.'],
  ['Adam','Equal sharing would create a stronger community. Some participants cannot do physical work but may contribute in other ways, such as arranging supplies or welcoming new members. Counting every hour could turn a cooperative activity into a competition.']],
 ['Repair or Replace','Professor Zoe Bennett','A university department must decide whether to repair older equipment or replace it with newer models. Repairs cost less initially, while replacement may offer better performance. What should be the most important consideration in making this decision?',
  ['Leila','The department should consider the total cost over time. An inexpensive repair is not a good investment if the equipment will fail again soon or regularly interrupt work. A reliable new model might save both money and frustration over several years.'],
  ['Sam','Environmental impact deserves the greatest weight. Replacing a working device creates waste and requires materials for a new one. Departments should keep equipment in service when it can still meet their actual needs, even if newer models have extra features.']],
 ['Teaching Local History','Professor David Mensah','In schools, local history can be taught through visits to historical places or through carefully prepared classroom materials. If teachers have limited time and funding, which approach should they prioritise? Explain what students would gain.',
  ['Isabella','Visiting a place makes history concrete. Students can observe its scale and surroundings, which helps them connect past events to their own community. One well-planned visit may leave a stronger impression than several lessons based only on descriptions.'],
  ['Henry','Classroom materials are easier to make accurate and accessible. A visit can be distracting, and some students may not be able to travel. Photographs, maps, and short documents can be compared closely in class, allowing students to examine evidence rather than just see a site.']],
 ['Student Media','Professor Fatima Ali','A student radio programme can either cover issues affecting campus life or introduce topics from the wider community. If the programme has only one hour a week, where should its main focus be? Support your opinion.',
  ['Ruby','Campus issues should come first because the programme has a specific audience whose needs are often overlooked by larger media. Reporting on library access or student services can produce practical benefits and encourage students to participate in decisions.'],
  ['Leo','A wider community focus would help students move beyond campus routines. Interviews with local workers, artists, or organisers can connect academic ideas with real situations. The programme could still make those topics relevant to students without limiting itself to university issues.']],
 ['Research Assessment','Professor Victor Park','University research courses often end with a written report. Some teachers also require a short public presentation. Is the presentation a valuable part of assessing the project, or should the written report be sufficient? Explain your answer.',
  ['Zara','A presentation is valuable because explaining a project to listeners tests whether students understand it. Questions can reveal unclear assumptions that a polished report might hide. Communicating research to a non-specialist audience is also an important skill in many careers.'],
  ['Finn','The report should be sufficient because public-speaking confidence is different from research ability. A student may have completed careful, original work but struggle with a short presentation. Adding another assessment can reward performance rather than the quality of the investigation.']],
 ['Language Exchange','Professor Mei Tan','Language exchange programmes pair learners who help each other practise different languages. Should coordinators match partners mainly by similar interests or by similar proficiency levels? Which factor matters more for a successful partnership?',
  ['Layla','Similar interests matter more because partners need reasons to keep talking. Two people who enjoy the same activities can find topics naturally and may build a friendship that keeps the exchange going even when language practice feels difficult.'],
  ['Oscar','Similar proficiency matters more because both partners should be able to benefit equally. A large gap can turn one person into a teacher rather than a partner. Shared interests are useful, but coordinators can provide topics when partners do not have many in common.']],
 ['Exercise Participation','Professor Emma Carter','To encourage students to exercise, a university can organise competitive sports events or provide informal activities that people can join without registration. Which approach is more likely to increase participation among students who currently exercise very little?',
  ['Eva','Informal activities remove barriers. A student who is unsure of their ability may try a short walk or an open exercise session but avoid joining a competition. Flexible participation also makes it easier to fit activity around an unpredictable study schedule.'],
  ['Theo','Competitions can provide a clear goal and a reason to practise regularly. Students may be more motivated when friends form a team and work toward an event together. Different ability levels could have separate competitions so that beginners are not discouraged.']],
 ['Group Travel','Professor Anthony Flores','When student groups travel to a new place, organisers often plan every activity. Others leave significant free time for participants to explore independently. Which approach provides a more valuable learning experience, and why?',
  ['Mila','A detailed plan helps students use limited time effectively. Organisers can arrange access to places that individual visitors might miss and connect each activity with the purpose of the trip. Free time is useful, but it should not replace the shared programme.'],
  ['Jack','Independent exploration encourages students to notice things and make decisions for themselves. People have different interests, so one schedule cannot provide the best experience for everyone. A few common activities followed by free time would allow more personal learning.']],
 ['Peer Feedback','Professor Alice Grant','Many writing courses ask students to comment on one another’s drafts. Should peer feedback primarily identify problems, or should it give equal attention to what the writer has done well? What approach would best help the writer revise?',
  ['Dana','Identifying problems should be the priority because revision time is limited. General praise does not show a writer what to change. Clear comments about a confusing argument or missing evidence give the writer a concrete task and can lead directly to a stronger draft.'],
  ['Yusuf','Writers also need to know which choices are effective. Otherwise, they may remove a useful example or change an already clear passage. Specific praise can explain why something works, so it can guide revision just as much as a comment about a weakness.']],
 ['Orientation Activities','Professor Peter Novak','New students often attend an orientation programme before classes begin. Should the programme spend more time explaining rules and services or helping students build social connections? Which priority would better support students in their first semester?',
  ['Elena','Practical information should come first. Students need to know how to register, get academic support, and handle common problems. Friendships will develop in classes, but missing an important deadline can have consequences that are difficult to reverse.'],
  ['Ravi','Social connections are more important because they make students comfortable asking for help later. A long list of rules is easy to forget. If students meet supportive classmates and staff, they will have people to contact when a real question arises.']],
 ['Digital Certificates','Professor Rachel Hill','Short courses increasingly offer digital certificates for completing a set of activities. Do these certificates motivate people to develop useful skills, or do they encourage learners to focus too much on collecting credentials? Explain your position.',
  ['Imani','Certificates can motivate people by giving them a clear target and evidence of progress. A person balancing work and study may benefit from a short course that feels manageable. The certificate can also help them describe what they learned when applying for opportunities.'],
  ['James','The credential can distract from meaningful practice. Some learners may complete the minimum tasks and quickly move on to another certificate without using the skill. Courses should reward demonstrated ability rather than simply finishing a sequence of activities.']],
 ['Public Cultural Events','Professor Samuel Reed','Public cultural events often try to attract the largest possible audience. Should organisers choose familiar themes that many visitors already enjoy, or introduce unfamiliar themes that may appeal to fewer people? What should guide the decision?',
  ['Anika','Familiar themes make an event welcoming and can bring together people who would not normally attend. Once visitors feel comfortable, organisers can introduce less familiar material as part of the programme. Reaching people is necessary before an event can broaden their interests.'],
  ['Dylan','Introducing unfamiliar themes is an important public role. Commercial entertainment already provides plenty of popular material, so cultural events should offer experiences that are harder to find. A smaller audience can still gain a great deal from a thoughtful programme.']],
 ['Borrowing Equipment','Professor Claire Stone','Universities lend students equipment such as cameras and scientific instruments. Should frequent borrowers receive longer loan periods, or should the same short loan limit apply to everyone? Which policy would be fairest and most useful?',
  ['Hana','Experienced borrowers could be allowed longer loans because they have shown they can look after the equipment. Some projects need sustained access, and repeatedly returning an item creates unnecessary work. A good borrowing record is a reasonable basis for flexibility.'],
  ['Max','The same limit should apply to everyone because new students need access too. If regular users keep equipment for long periods, other people may never get a chance to try it. Students with longer projects could request a special exception rather than receive automatic priority.']],
 ['Short Presentations','Professor Luis Ortega','In many workplaces and university classes, people are asked to explain complex ideas in very short presentations. Is learning to be brief more valuable than having enough time to explain every detail? What should presenters aim to achieve?',
  ['Yara','Being brief is valuable because it forces a presenter to identify the central idea. Listeners cannot remember every detail anyway. A clear explanation of the most important point, followed by an opportunity for questions, often communicates more effectively than a long talk.'],
  ['Thomas','A strict time limit can oversimplify an important issue. Some ideas need background and qualifications, and leaving them out may give listeners a misleading impression. Presenters should use enough time to explain the reasoning, even if that means covering fewer separate points.']]
];
const email=(row,id)=>({id,title:row[0],scenario:row[1],recipient:row[2],subject:row[3],requirements:row[4]});
const discussion=(row,id)=>({id,title:row[0],professor:row[1],question:row[2],posts:row.slice(3).map(([name,text])=>({name,text}))});
export const legacyWritingTests=rows.map((group,i)=>{const n=String(i+1).padStart(2,'0'),id='writing-test-'+n;return {id,title:'Writing Test '+n,topic:discussions[i][0],sentences:group.map((r,j)=>S(id+'-s'+String(j+1).padStart(2,'0'),...r)),email:email(emails[i],id+'-email'),discussion:discussion(discussions[i],id+'-discussion')};});
export const writingTestsV3=legacyWritingTests.map(f=>({...f,sentenceRevision:3,sentences:sentenceTestsV3.find(t=>t.formId===f.id).items}));
export const archivedWritingTests=[...writingTestsV3.map(reviseWritingTest),...writingTestAdditions];
export const writingTests=[...writingRefreshA,...writingRefreshB,...writingRefreshC,...writingRefreshD];
export const allWritingTests=[...writingTests,...archivedWritingTests];
export function findWritingTest(id,revision){
 const current=writingTests.find(t=>t.id===id);
 if(current)return current;
 const forms=revision===undefined||revision===4?archivedWritingTests:revision===3?writingTestsV3:legacyWritingTests;
 return forms.find(t=>t.id===id);
}
export const legacyWritingSentences=practiceRows.map((r,i)=>S('writing-practice-s'+String(i+1).padStart(2,'0'),...r));
// Old tasks remain resolvable for saved responses, evaluations, backups and evidence.
// They are never offered as new or resumable standalone practice.
const replacedNovemberEmailTasks=november17Emails.filter(t=>!retainedNovember17EmailIds.has(t.id));
export const removedEmailTaskId='writing-email-original-20261119-021';
export const archivedWritingEmails=[...emails.slice(15).map((r,i)=>email(r,'writing-practice-email-'+(i+1))),...emailExpansionA,...emailExpansionB,...emailExpansionC,...emailExpansionD,...emailExpansionE,...[...originalEmails,...novemberEmails].filter(t=>!retainedEmailIds.has(t.id)),...replacedNovemberEmailTasks,...nextEmailTasks.filter(t=>t.id===removedEmailTaskId)];
export const archivedWritingDiscussions=[...november22Discussions,...originalDiscussionTasks,...discussions.slice(15).map((r,i)=>discussion(r,'writing-practice-discussion-'+(i+1))),...discussionExpansionA,...discussionExpansionB,...discussionExpansionC,...discussionExpansionD,...discussionExpansionE];
export const writingPractice={sentences:[],email:[...[...originalEmails,...novemberEmails].filter(t=>retainedEmailIds.has(t.id)),...november17Emails.filter(t=>retainedNovember17EmailIds.has(t.id)),...conciseEmailTasks,...additionalEmailTasks,...nextEmailTasks.filter(t=>t.id!==removedEmailTaskId)],discussion:november23Discussions};
// A completed submission may exist in the browser before it reaches the server.
export function availableEmailPractice(attempts=[]){
 const completed=new Set(attempts.filter(a=>a.kind==='email').map(a=>a.taskId));
 return [...writingPractice.email,...replacedNovemberEmailTasks.filter(t=>completed.has(t.id))];
}
export function findWritingPractice(kind,id){return [...(writingPractice[kind]||[]),...(kind==='email'?archivedWritingEmails:kind==='discussion'?archivedWritingDiscussions:[])].find(t=>t.id===id);}

export {sentenceSets,archivedSentenceSets};
export function writingSentenceItems(kind,id,revision){if(kind==='test')return findWritingTest(id,revision??4)?.sentences||[];if(kind==='sentence-set')return findSentenceSet(id,revision)?.items||[];return kind==='sentence'?[...writingPractice.sentences,...legacyWritingSentences].filter(t=>t.id===id):[];}

// Reconcile displayed practice totals with accepted-key corrections without
// rewriting saved submissions. Full-test totals retain their stored revisions.
const correctedDesignItem='writing-sentence-balanced-037-q01';
export function sentenceMarkedCorrect(attempt,item){
 return (item.id===correctedDesignItem&&attempt.sentenceCorrection===correctedDesignItem)
  ||gradePracticeOrder(item,attempt.answers[item.id]||[]);
}
export function practiceSentenceScore(attempt){
 if(!['sentence','sentence-set'].includes(attempt.kind))return attempt.sentenceScore;
 return writingSentenceItems(attempt.kind,attempt.taskId,attempt.sentenceRevision||1).filter(q=>sentenceMarkedCorrect(attempt,q)).length;
}

const revisedPracticeOriginals=new Map([...tomorrowSentenceSets,...novemberOriginalSentenceSets,...guideSentenceSetsV1].map(t=>[t.id,t]));
export function findSentenceSet(id,revision){
 if(revision===1&&revisedPracticeOriginals.has(id))return revisedPracticeOriginals.get(id);
 return sentenceSets.find(t=>t.id===id)||archivedSentenceSets.find(t=>t.id===id)||legacySentenceSets.find(t=>t.id===id);
}
