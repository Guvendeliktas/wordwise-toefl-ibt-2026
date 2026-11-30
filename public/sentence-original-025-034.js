import {q} from './sentence-authoring.js';
// All utterances authored independently; the helper assigns metadata only.
const Q=(family,...args)=>({...q(...args),designFamily:family});
// Editorially chosen fixed middle text; no utterances are generated or substituted.
const fixedMiddle={25:[3,3],26:[2,3],27:[8,3],28:[5,3],29:[3,4],30:[5,4],31:[1,4],32:[7,5],33:[6,4],34:[2,3]};
const alternativeOrders={
 '25:8':[[0,3,2,1,4,5,6]],
 '27:9':[[0,3,2,1,4,5,6]],
 '28:2':[[0,1,4,5,6,2,3]],
 '28:4':[[0,1,2,5,6,3,4]],
 '28:6':[[0,2,1,3,4,5]],
 '29:8':[[0,1,2,3,4,6,5]],
 '29:9':[[0,1,2,3,6,5,4]],
 '30:3':[[0,3,2,1,4,5,6]],
 '30:9':[[0,2,3,4,5,1,6],[0,2,3,1,4,5,6]],
 '31:6':[[0,1,2,5,6,4,3]],
 '34:1':[[0,4,5,6,7,3,1,2]],
 '34:5':[[0,1,2,6,3,4,5,7]],
 '34:8':[[0,1,2,3,4,6,5]],
 '34:9':[[0,4,5,2,3,1]]
};
function support(item,index){
 if(item.layout)return item;
 const remap=n=>n<index?n:n-1,layout=item.answer.map((_,i)=>i===index?{fixed:item.chunks[i]}:{slot:remap(i)});
 return {...item,chunks:item.chunks.filter((_,i)=>i!==index),answer:item.answer.filter(n=>n!==index).map(remap),layout,...(item.alternatives?{alternatives:item.alternatives.map(a=>a.filter(n=>n!==index).map(remap))}:{})};
}
const make=(n,title,items)=>({id:'writing-sentence-balanced-'+String(n).padStart(3,'0'),title,topic:title,taskId:'writing.sentence',contentVersion:1,status:'published',seconds:360,timerSeconds:360,mixedStructure:true,practiceLevel:'Orta',originalBatch:'2026-11-13',difficultyNote:'Beğenilen orta düzeyde karışık pratik; ETS güçlük kalibrasyonu değildir.',review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-13',method:'Bağımsız yazım ve editoryal inceleme; ETS onayı değildir.'},items:items.map((raw,i)=>{const item=alternativeOrders[n+':'+i]?{...raw,alternatives:alternativeOrders[n+':'+i]}:raw;return {...((fixedMiddle[n]?.[0]===i)?support(item,fixedMiddle[n][1]):item),id:'writing-sentence-balanced-'+String(n).padStart(3,'0')+'-q'+String(i+1).padStart(2,'0'),contentVersion:1};})});
export const novemberSentenceSets=[
 make(25,'Useful Details',[
 Q('embedded','The parcel notice has no collection hours.','know|whether|the counter|stays open|during|the lunch break','Whether yan sorusu','Whether ardından özne ve yüklem düz sırada gelir; during bir isim öbeği alır.',{prefix:'Do you',suffix:'?'}),
 Q('relative','These jars all look alike. Which one contains the mild sauce?','Choose|the jar|whose lid|has|a small green sticker beside the date','Whose ile sahiplik','Whose lid kavanozun kapağını belirtir; has öznesi lid ile tekildir.'),
 Q('negative','Can I put the fresh bread straight into this bag?','should|not|be packed|until|it|has cooled completely','Olumsuz edilgen','Should not be packed olumsuz modal edilgendir; until tamamlanma sınırını belirtir.',{prefix:'The bread'}),
 Q('wh','The volunteer says these coins are no longer accepted.','When|did|the machines|stop|accepting|the older coins|at the sports center','Stop ve -ing','Did sonrası stop yalındır; stop accepting bir eylemi bırakmayı anlatır.',{suffix:'?'}),
 Q('complement','My suitcase is too heavy to lift onto the shelf.','Would|you|mind|helping|with|this heavy suitcase','Mind sonrası eylem','Mind helping -ing alır; with sonrası this heavy suitcase gelir.',{suffix:'?',layout:[0,1,2,3,'me',4,5]}),
 Q('comparison','Does the smaller pan work for this recipe?','is|deep enough|to hold|the mixture|without|spilling','Enough ile yeterlilik','Deep enough to hold yeterli derinliği belirtir; without spilling edat sonrası -ing biçimidir.',{prefix:'The smaller pan'}),
 Q('statement','The missing label was inside the box all along.','must have fallen|between|the folded towels|during|the journey','Geçmişe ilişkin çıkarım','Must have fallen geçmişteki olaya ilişkin güçlü çıkarımdır; fallen üçüncü hâldir.',{prefix:'The label'}),
 Q('yes-no','I thought this ticket included the return journey.','Does|this price|include|the return trip|or|only|the outward journey','Does sorusu ve seçenek','Does ile include yalın kalır; or iki isim öbeğini karşılaştırır.',{suffix:'?'}),
 Q('parallel','Who needs to receive the revised delivery instructions?','Both|the supplier|and|the receptionist|need|a copy|of these instructions','Birleşik özne','Both ... and çoğul özne oluşturur; need çoğul özneyle uyumludur.'),
 Q('clause','Why are we leaving the glass bottles here?','Because|the path|is uneven,|we|are carrying|the bottles|separately','Neden yan cümlesi','Because ardından tam cümle gelir; ana cümlede ikinci bir neden bağlacı gerekmez.')
 ]),
 make(26,'Trying a Different Approach',[
 Q('comparison','This brush leaves marks on the wet clay.','might be|easier|to smooth|the edges|with|a damp sponge','Sıfat ve mastar','It might be easier to smooth öneriyi belirtir; with kullanılacak aracı gösterir.',{prefix:'It'}),
 Q('yes-no','The instructor suggested recording our practice.','Have|you|tried|listening|to yourself|without|watching the video of your performance','Try sonrası -ing','Have you tried deneyimi sorar; try listening bir yöntemi denemeyi anlatır.',{suffix:'?'}),
 Q('relative','The first recipe has no dairy products.','That|is|the recipe|my cousin|recommended|when|we were planning our picnic','Nesne ilgi cümlesi','My cousin recommended, recipe sözcüğünü niteler; nesne olan ilgi zamiri düşebilir.'),
 Q('complement','I keep pressing too hard with the pencil.','The tutor|advised|me|to loosen|my grip|before|drawing again','Advise + nesne + mastar','Advised me to loosen tavsiye edilen eylemi bağlar; before drawing aynı kişinin sonraki eylemidir.'),
 Q('embedded','What exactly should we compare in the two recordings?','explained|how|the second recording|differs|from|the first one','Dolaylı how','How the second recording differs düz yan cümle sırasıdır; differ from kalıbı kullanılır.',{prefix:'She'}),
 Q('negative','Does the keyboard have to be connected to the speakers?','do|not|need|external speakers|to practise|with|headphones','Gereklilik yokluğu','Do not need zorunlu olmadığını belirtir; to practise amaç bildirir.',{prefix:'You'}),
 Q('wh','The class built a bridge from paper without using glue.','How|did|they|keep|the two ends|from|sliding apart','Keep ... from -ing','Did sonrası keep yalındır; keep something from sliding kaymayı önlemek demektir.',{suffix:'?'}),
 Q('statement','My first attempt at the knot came undone.','seems|to hold|better|when|both ends|of the cord|are damp','Seem ve koşul','Seems to hold görünüşe dayalı yargıdır; when ardından tam bir yan cümle gelir.',{prefix:'The knot'}),
 Q('clause','Can I start adding color before the sketch is finished?','Unless|the outline|is clear,|the colors|will|hide|the main shape','Unless koşulu','Unless olumsuz koşul kurar; yan cümlede gelecek için ayrıca will kullanılmaz.'),
 Q('parallel','What should I do with the practice sheet?','Keep|the first version|and|compare|it|with|your final attempt','Paralel emir','Keep ve compare aynı biçimde iki emir fiilidir; compare with karşılaştırmayı kurar.')
 ]),
 make(27,'People and Responsibilities',[
 Q('relative','Someone needs to check the names on these badges.','give|the badges|to|whoever|is checking|the guest list','Whoever isim cümlesi','Whoever is checking bütünü to edatının nesnesidir.',{prefix:'Please'}),
 Q('wh','The group has agreed to pay for the replacement cable.','Who|is responsible|for|finding out|how much|the replacement|will cost','Özne sorusu','Who öznedir; responsible for finding out ve how much yan sorusu düz sırayı korur.',{suffix:'?'}),
 Q('embedded','A visitor wants to bring a large drawing tube.','Could|you|check|whether|large bags|are allowed|inside|the gallery','Whether edilgen','Could you check ana sorudur; whether large bags are allowed düz yan sorudur.',{suffix:'?'}),
 Q('statement','The desk manager needs the signed attendance sheet today.','has|asked|for|the sheet|to be returned|before|six','Nesne ve edilgen mastar','Asked for the sheet to be returned, talep edilen edilgen eylemi belirtir.',{prefix:'The manager'}),
 Q('clause','Will I have to explain the display by myself?','If|you|need help,|one of us|can|answer|questions with you','Koşul ve destek','If yan cümlesi ihtiyacı belirtir; one of us tek bir kişidir.'),
 Q('complement','I do not know how to introduce the guest speaker.','Would|you|like|to read|the short introduction|before|the event','Would like tamamlayıcısı','Would like to read isteği sorar; olay öncesini before the event belirtir.',{suffix:'?',layout:[0,1,2,'me',3,4,5,6]}),
 Q('negative','Has someone already called the people on the waiting list?','No one|has been asked|to contact|them|until|a seat|becomes available','Olumsuz özne ve edilgen','No one tekildir; has been asked to contact edilgen görevlendirmedir.'),
 Q('comparison','Which room should the visitors use for the discussion?','would|be more suitable|than|the one|beside|the busy entrance','Karşılaştırmalı uygunluk','More suitable than iki odayı karşılaştırır; the one tekrar eden room yerine geçer.',{prefix:'This room'}),
 Q('yes-no','The photographer needs to know who agreed to appear online.','Has|every participant|been told|where|the photographs|will be published','Perfect edilgen soru','Has every participant been told ana sorudur; where düz yan cümleyle tamamlanır.',{suffix:'?'}),
 Q('parallel','Do both people need to sign this form?','Either|the owner|or|an authorized assistant|can|sign|on the final page','Either ... or','Either ... or seçenek sunar; modal can sonrasında sign yalındır.')
 ]),
 make(28,'What We Expected',[
 Q('negative','Did all the runners receive the same starting time?','Not|everyone|was told|that|the start|had been moved|forward','Olumsuzluğun kapsamı','Not everyone herkesin bilgilendirilmediğini belirtir; had been moved daha önceki değişikliktir.'),
 Q('embedded','I thought the fee covered both classes.','know|why|we|were charged|for|the second session','Why yan sorusu','Do you know ana sorudur; why we were charged düz sıradadır.',{prefix:'Do you',suffix:'?'}),
 Q('comparison','The walk looked much shorter on the map.','took|longer|to reach|the village|than|we|had expected','Beklenti karşılaştırması','It took ... to reach süreyi anlatır. Than we had expected, longer sözcüğünden hemen sonra veya mastar öbeğinin sonunda bulunabilir; iki sıralama da geçerlidir.',{prefix:'It'}),
 Q('relative','I cannot find the instructions I received last week.','Are|these|the instructions|that came|with|your new portable sewing machine','Özne ilgi cümlesi','That came instructions sözcüğünü niteler; are these soru sırasıdır.',{suffix:'?'}),
 Q('clause','Why was the picnic moved into the hall?','Although|the morning|was sunny,|heavy rain|was expected|later|that afternoon','Karşıtlık ve edilgen','Although karşıt koşulu belirtir; was expected hava tahminini edilgen anlatır. Later that afternoon zaman öbeği ana cümlenin başında veya sonunda bulunabilir; iki sıra da kabul edilir.'),
 Q('yes-no','The order tracker says my parcel has arrived.','Could|it|have been delivered|to|the shop|across|the road','Modal perfect edilgen','Could it have been delivered geçmişteki olası teslimatı sorar.',{suffix:'?'}),
 Q('complement','Why did the coach stop the practice so early?','wanted|us|to rest|rather than|risk|another injury before the competition','Want ve rest fiilinin iki kullanımı','Wanted us to rest: dinlenmemizi istedi. Wanted to rest us: bizi dinlendirmek istedi; rest spor bağlamında nesne alabilir. İki sıralama da geçerlidir. Rather than risk alternatif eylemi bağlar.',{prefix:'She'}),
 Q('wh','The building was closed when I arrived.','What|were|you|planning|to do|after|collecting|your documents','Geçmiş plan sorusu','Were you planning ana sorudur; after collecting aynı öznenin önceki eylemini bağlar.',{suffix:'?'}),
 Q('parallel','Did the broken microphone ruin the whole talk?','The speaker|kept talking,|and|the audience|moved|closer|to the stage','İki cümleyi bağlama','And iki tam cümleyi bağlar; closer to hareketin hedefini gösterir.'),
 Q('statement','The fruit arrived before the market opened.','had already been placed|in|the cool storage room|by|seven','Past perfect edilgen','Had already been placed geçmişteki bir saatten önce tamamlanmış işlemi belirtir.',{prefix:'The boxes'})
 ]),
 make(29,'Finding a Workable Option',[
 Q('yes-no','The blue fabric costs a little more than the gray one.','Would|you|prefer|to wait|until|the cheaper fabric|is available','Tercih sorusu','Would you prefer to wait tercih edilen eylemi sorar; until zaman sınırıdır.',{suffix:'?'}),
 Q('complement','Why does the guide want another person near the stairs?','needs|someone|to help|visitors|carry|their bags up the narrow stairs','Need ve help','Needs someone to help görev ihtiyacını belirtir; help sonrası carry yalındır.',{prefix:'She'}),
 Q('clause','Can we stop for lunch without missing the train?','As long as|we leave|by one,|we|should reach|the station|in time','As long as koşulu','As long as yeterli koşulu kurar; in time yetişmeyi belirtir.'),
 Q('relative','I want a bag I can use in rainy weather.','You|need|one|that|keeps|your papers dry|without|being too heavy','İlgi ve without -ing','That keeps one ismini niteler; keep papers dry nesne ve sıfatla kurulur.'),
 Q('complement','Can we make the labels larger without using more paper?','is|to reduce|the amount of space|between|the individual labels','To-mastar yüklem tamamlayıcısı','One option is to reduce bir seçeneği tanımlar; between çoğul labels ile kullanılır.',{prefix:'One option'}),
 Q('embedded','The timetable lists two different departure points.','tell|me|which entrance|the driver|will be waiting|outside','Edatın sonda kalması','Which entrance ... outside yer bilgisini sorar; yan soruda özne-yüklem sırası düzdür.',{prefix:'Can you',suffix:'?'}),
 Q('negative','Should we buy the equipment before our application is approved?','would|not|buy|anything|until|we know|the grant|is confirmed','Would ile tavsiye','I would not buy olumsuz tavsiyedir; until we know bekleme sınırını belirtir.',{prefix:'I'}),
 Q('wh','Several shelves are adjustable, but not all of them.','Which shelves|can|be moved|without|taking|the whole unit|apart','Wh ve modal edilgen','Which shelves can be moved edilgen sorudur; without taking bir eylemi yapmadan demektir.',{suffix:'?'}),
 Q('statement','Can you cover the soup while I slice the bread?','will stay|warm|if|we|leave|the lid|on','Sıfat ve koşul','Stay warm durumu belirtir. Leave the lid on ve leave on the lid, kapağı üzerinde bırakmak anlamında geçerlidir; isim nesne iki konumda da olabilir. Nesne it zamiri olsaydı yalnız leave it on kullanılırdı.',{prefix:'The soup'}),
 Q('parallel','What should I bring to the first rehearsal?','You|can|bring|either|your own instrument|or|one borrowed from school','Paralel seçenekler','Either ... or iki nesne seçeneğini bağlar; borrowed from school one sözcüğünü niteler.')
 ]),
 make(30,'Checking Before Acting',[
 Q('wh','The website says delivery is free for some orders.','What|is|the minimum amount|we|must spend|to get|free delivery','Miktar ve amaç','What is miktarı sorar; we must spend, amount ismini niteler ve to get amaç bildirir.',{suffix:'?'}),
 Q('statement','I did not ask the other members before ordering the shirts.','should have checked|which sizes they wanted|before|placing|the order','Geçmişe ilişkin eleştiri','Should have checked yapılması gereken geçmiş eylemdir; before placing aynı özneyi korur.',{prefix:'You'}),
 Q('embedded','The sample looks darker than the picture on the website.','wonder|whether|the color|will look different|in|natural light','Whether belirsizliği','I wonder whether belirsizliği ifade eder; will look different düz yan cümledir.',{prefix:'I'}),
 Q('parallel','Can I submit the form now and add the photo later?','Both|the form|and|the photograph|must|be submitted|at the same time','Both ve modal edilgen','Both ... and birleşik öznedir; must be submitted teslim zorunluluğunu belirtir.'),
 Q('complement','What does the caretaker want us to do with the benches?','has asked|us|not|to move|the benches|without|asking first','Olumsuz mastar','Has asked us not to move eylemi olumsuzlar; without asking önce izin almadan demektir.',{prefix:'He'}),
 Q('yes-no','This container has a symbol I do not recognize.','Does|that symbol|mean|the container|can|be used|in|an oven','Ana soru ve içerik cümlesi','Does that symbol mean ana sorudur; can be used modal edilgendir.',{suffix:'?'}),
 Q('relative','We need someone who knows the city from a visitor’s perspective.','Ask|the student|who|arrived|last month|to review|our directions','İlgi ve ask','Who arrived student ismini niteler; ask the student to review ana yapıdır.'),
 Q('comparison','Is the large container worth taking on the hike?','is|far heavier|than|we need|for|a single afternoon','Karşılaştırmanın güçlendirilmesi','Far heavier than karşılaştırmayı güçlendirir; need sonrasındaki tekrar eden isim düşmüştür.',{prefix:'The container'}),
 Q('clause','Why is the class waiting before opening the sealed bags?','Before|we open|the bags,|we|must record|the number|on each label','Zaman ve zorunluluk','Before yan cümlesi önceki eylemi sınırlar; must record ana yüklemdir.'),
 Q('negative','Did the technician promise that every file could be recovered?','did|not|say|that|all the files|could|be recovered','Aktarılan olumsuz bildirme','Did not say, söyleme eylemini olumsuzlar. Did say vurgu bildirir; not yan cümlede de bulunabilir: She did say that all the files could not be recovered. Ayrıca She did say that not all the files could be recovered sırası da geçerlidir. Bu cevaplar aynı anlamı taşımaz, ancak bağlam hepsine izin verir. Could be recovered modal edilgendir.',{prefix:'She'})
 ]),
 make(31,'Sharing an Activity',[
 Q('complement','Some visitors have never used a pottery wheel.','Let|them|watch|a short demonstration of the basic technique|before|trying|it themselves','Let ve yalın fiil','Let them watch yapısında watch yalındır; before trying aynı kişilerin sonraki eylemidir.'),
 Q('relative','Someone brought a small dog into the garden.','The person|whose dog|is running|around near the tables|should|keep|it nearby','Whose ve ana özne','Whose dog is running person ismini niteler; should keep ana yüklemdir.'),
 Q('yes-no','We have twice as many guests as we expected.','Is|there|enough food|to serve|everyone|before|the shops close','There ve enough','Is there enough food varlık sorusudur; enough to serve yeterliliği anlatır.',{suffix:'?'}),
 Q('comparison','The younger children cannot see the demonstration from the back.','Would|it|be easier|for them|to see|from|the front row','For + kişi + mastar','Would it be easier ana sorudur; for them to see eylemi yapacak kişiyi belirtir.',{suffix:'?'}),
 Q('embedded','The teams want to know how the winner is chosen.','explain|what|happens|if|two teams|receive|the same score','Özne yan sorusu','What happens yan sorusunda what öznedir; if eşitlik koşulunu ekler.',{prefix:'Please'}),
 Q('clause','Should we move indoors now that the wind is stronger?','Since|the paper|keeps blowing away,|we|should finish|the drawings|inside','Since ile neden','Since burada neden belirtir; keep blowing devam eden durumu anlatır.'),
 Q('parallel','How can I make myself useful while everyone is cooking?','You|could|either|wash the vegetables|or|set out|the clean plates','Either ve paralel fiiller','Could sonrası wash ve set out yalındır; either ... or eylemleri bağlar.'),
 Q('wh','Only a few people have used this kind of tent.','How many|of you|have|put up|a tent|without|any written instructions','Perfect deneyim','How many of you çoğul öznedir; have put up deneyimi sorar.',{suffix:'?'}),
 Q('negative','Everyone can decorate a pot, but can we take them home today?','cannot|be taken home|until|the paint|is|completely dry','Zaman sınırı ve edilgen','Cannot be taken home yasak/olanaksızlığı belirtir; until kuruma sınırıdır.',{prefix:'The pots'}),
 Q('statement','The sandwiches were ready before any guests arrived.','had been covered|with|a clean cloth|before|the doors opened','Past perfect edilgen','Had been covered örtme işlemini daha sonraki açılıştan önce konumlandırır.',{prefix:'They'})
 ]),
 make(32,'Making Sense of Feedback',[
 Q('statement','My tutor liked the evidence but could not follow my conclusion.','She|suggested|moving|the explanation of our choice|closer|to|the supporting example','Suggest sonrası -ing','Suggested moving önerilen eylemdir; closer to bir ögeye yaklaştırmayı belirtir.'),
 Q('negative','Should I remove the photograph just because the colors are unusual?','unusual colors|do|not|necessarily|make|a photograph|less effective','Olumsuz yargının sınırı','Do not necessarily her durumda geçerli olmadığını belirtir; make nesne ve sıfat alır.',{prefix:'The'}),
 Q('comparison','Which of these introductions is easier to understand?','The second|explains|the purpose|more clearly|than|the opening|we wrote yesterday','Zarfla karşılaştırma','More clearly fiili niteler; we wrote yesterday opening sözcüğüne bağlı nesne ilgi cümlesidir.'),
 Q('wh','The tutor circled this paragraph but left no written comment.','What|do|you|think|she|wanted|us|to change in this paragraph','Do you think ara yapısı','What do you think ana sorusunun içeriği she wanted us to change biçiminde tamamlanır.',{suffix:'?'}),
 Q('embedded','The group gave our presentation a low rating for pace.','asked|whether|we|had spoken|too quickly|during|the introduction','Aktarılan soru','Asked whether sonrasında düz özne-yüklem sırası ve had spoken kullanılır.',{prefix:'I'}),
 Q('complement','I would rather fix one section before revising the whole report.','Would|you|recommend|starting|with|the section|about|our most surprising findings','Recommend sonrası -ing','Recommend starting bir yöntem önerisidir; with başlangıç bölümünü bağlar.',{suffix:'?'}),
 Q('relative','The tutor says one example needs more explanation.','means|the example|we discussed|at|the end|of|yesterday’s lesson','Nesne ilgi cümlesi','We discussed, example sözcüğünü niteler; at the end of zaman noktasını belirtir.',{prefix:'She'}),
 Q('parallel','Should our conclusion repeat all the results?','It|should|summarize|the main finding|and|explain|why|it matters','Paralel yüklemler','Should summarize ve explain aynı modalı paylaşır; why it matters düz yan sorudur.'),
 Q('yes-no','I have added a caption below the map.','Does|the caption|make|it|clear|which area|we|studied','Make it clear','Make it clear, ardından gelen which area we studied içeriğinin açıklığını belirtir.',{suffix:'?'}),
 Q('clause','The paragraph seems too short after removing the repeated ideas.','Although|it|is shorter,|the revised paragraph|still|contains|the essential information','Karşıtlık','Although it is shorter kısa oluşla ana cümledeki yeterliliği karşılaştırır.')
 ]),
 make(33,'Small Changes to a Routine',[
 Q('clause','Can I water these plants before the room gets warmer?','If|the soil|still feels damp,|you|can wait|until|tomorrow morning','If ve until','Feel damp durum bildirir; if koşulu, until zaman sınırını kurar.'),
 Q('yes-no','The shop has moved its collection desk upstairs.','Will|customers|be able|to collect|their orders|without|using|the stairs','Be able to','Will customers be able to collect gelecekteki olanağı sorar; without using edat tamamlayıcısıdır.',{suffix:'?'}),
 Q('wh','The new timetable leaves a long break between lessons.','Why|have|they|left|such a long gap|between|the two classes','Perfect why sorusu','Have they left soru sırasıdır; such a long gap sıfatlı isim öbeğidir.',{suffix:'?'}),
 Q('relative','Who should receive the spare key after I finish my shift?','Give|it|to|the person|who|is opening|the building tomorrow','Özne ilgi cümlesi','Who is opening person sözcüğünü niteler; give it to alıcıyı belirtir.'),
 Q('complement','I forget the lights when I leave through the back door.','Try|putting|a reminder|beside|the door|you|use when leaving','Try ile yöntem','Try putting bir çözümü denemeyi önerir; you usually use nesne ilgi cümlesidir.'),
 Q('negative','Can visitors still pay at the entrance with cash?','are|no longer|allowed|to pay|in cash|at|the entrance','No longer edilgen','Are no longer allowed artık izin verilmediğini anlatır; to pay izin verilen eylemdir.',{prefix:'Visitors'}),
 Q('embedded','The staff keep sending forms to the wrong office.','We|need|to establish|which office|handles|these applications|now that the teams have moved','Dolaylı which sorusu','Which office handles yan sorusunda which office öznedir; now mevcut düzeni belirtir.'),
 Q('comparison','The gate opens inward, so it blocks part of the path.','Moving|the bin|would|make|the entrance|much easier|to use','-ing özne ve make','Make + nesne + sıfat yapısında the entrance, make ile much easier arasına gelir. Make much easier to use the entrance sırası bu parçalarda geçersizdir: make sonrasında it gerekir, fakat bankada it yoktur. Moving the bin bütün olarak öznedir.'),
 Q('statement','The library wants our book donations sorted by age group.','have|the books|sorted|before|the volunteers|arrive|on Saturday','Have + nesne + ortaç','Have the books sorted düzenleme işini yaptırmayı belirtir; before zaman sınırıdır.',{prefix:'We will'}),
 Q('parallel','Do we need to change both the login name and the password?','Only|the password|needs changing;|the username|can|stay|the same','Paralel karşıt bilgi','Only kapsamı password ile sınırlar; needs changing edilgen anlam taşır.')
 ]),
 make(34,'Explaining a Decision',[
 Q('embedded','The prize was awarded before the final scores appeared online.','Can|you|explain|how|the judges|reached|their final decision about the winning design','How yan sorusu','Can you explain ana sorudur; how the judges reached düz yan soru sırasıdır.',{suffix:'?'}),
 Q('parallel','Why are you keeping the original packing materials?','They|protect|the bowls during transport|and|make|them|easier|to carry','Ortak özneli fiiller','Protect the bowls during transport ve make them easier to carry, They öznesine bağlı iki yüklem grubudur; and ile bağlanan bu gruplar ters sırada da gelebilir. They ambalaj malzemelerine, them kaselere gönderme yapar. Make them easier nesne-sıfat yapısıdır. Her iki sıra da kabul edilir.'),
 Q('relative','The lecture refers to an experiment from the previous chapter.','is|the experiment|whose results|led|to|a change|in the rules','Whose results','Whose results deneye ait sonuçları belirtir; led to sonuç ilişkisini kurar.',{prefix:'This'}),
 Q('comparison','Would a printed leaflet be better than a long email?','would be|more useful|for people|who|rarely check|their messages','Karşılaştırma ve ilgi','More useful yararlılığı karşılaştırır; who rarely check people sözcüğünü niteler.',{prefix:'A leaflet'}),
 Q('negative','Why did you leave the window closed during the lesson?','did|not want|the noise|outside|to interrupt|the recording','Olumsuz want yapısı','Did not want the noise to interrupt istenmeyen eylemi nesne ve mastarla belirtir.',{prefix:'I'}),
 Q('yes-no','The organizers say our team must choose a different name.','Have|they|given|a clear reason|for|asking|us|to change it','Perfect soru ve edat','İki sıra kabul edilir. Asking us to change it, bizden değiştirmemizi istemelerini açıkça belirtir. Given us a clear reason for asking to change it ise bize gerekçe vermelerini sorar ve organizatörlerin değişiklik talebini öne çıkarır. Ask to change ile ask us to change aynı yapı veya birebir aynı anlam değildir; ancak bu kısa bağlam tek yorumu zorunlu kılmadığından ikinci sıra da alternatif kabul edilir.',{suffix:'?'}),
 Q('statement','Why is there a second lid inside the lunch box?','helps|prevent|the sauce|from|spilling|into|the other sections','Prevent ... from -ing','Helps prevent ardından nesne gelir; prevent sauce from spilling dökülmeyi önlemektir.',{prefix:'It'}),
 Q('wh','You chose the smaller picture even though it was more expensive.','What|made|you|choose|that picture|instead of|the larger one','Make ve yalın fiil','Made you choose neden olan etkeni sorar; instead of isim öbeği alır.',{suffix:'?'}),
 Q('clause','The workshop is popular. Why not accept a few more people?','Because|the room|is small,|we|cannot safely fit|any more|work tables','Because ile gerekçe','Any more work tables, daha fazla çalışma masası demektir. Work tables any more sırası da dilbilgisel olarak mümkündür: any more cümle sonunda artık anlamındadır. Anlamlar aynı değildir; ancak ek kişi kabul edememe bağlamı ikinci yorumu kesin dışlamadığı için iki sıra da kabul edilir. Because the room is small gerekçeyi belirtir.'),
 Q('complement','The article sounds dismissive of people who prefer another method.','to explain|our choice|without|suggesting|other methods|are always wrong','Amaç ve without','Kanonik cevap kendi seçimimizi açıklayıp diğer yöntemleri yanlış ilan etmekten kaçınmayı önerir. We need to explain other methods are always wrong without suggesting our choice sırası da dilbilgiseldir: explain sonrasında that düşebilir; without suggesting our choice kendi seçimimizi önermeden demektir. İkinci cümle farklı bir yaklaşım önerir. Bağlam yalnızca yazının küçümseyici göründüğünü bildirir, hangi yaklaşımın seçileceğini açıkça belirlemez; bu belirsizlik nedeniyle iki sıra da kabul edilir.',{prefix:'We need'})
 ])
];
