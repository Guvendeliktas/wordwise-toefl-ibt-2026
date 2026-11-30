import {q} from './sentence-authoring.js';

// Brackets identify visible fixed text. Alternatives refer to movable pieces only.
function item(context,answer,explanation,extra,alts){
 const suffix=answer.endsWith('?')?'?':'.';
 const pieces=answer.replace(/\?$/,'').split('|');
 const movable=[];
 const layout=pieces.map(piece=>{
  if(piece.startsWith('['))return piece.slice(1,-1);
  movable.push(piece);
  return movable.length-1;
 });
 return q(context,movable.join('|'),'Cümle yapısı',explanation,{
  suffix,extra,alts,layout:layout.some(part=>typeof part==='string')?layout:undefined,
 });
}
const rows=[
 ['Borrowing Art Prints',[
  item('I cannot get this frame to sit flat against the wall.','Have|you|tried|turning|the|small|clip|at the top|sideways?','Try turning bir yöntemi denemeyi anlatır. Sideways, klipsin çevrilme yönünü belirtir.','turn',[[0,1,2,3,4,5,6,8,7]]),
  item('The print I reserved is still in the display case.','[Could]|you|find|out|when|the|librarian|plans|to|take it down?','Could you find out ana sorudur. When the librarian plans yan sorusunda özne fiilden önce gelir.','does'),
  item('These glass frames are surprisingly wide.','[This cart]|is|wide|enough|to carry|both|frames|at once','Wide enough to carry, arabanın iki çerçeveyi taşımaya yetecek genişlikte olduğunu belirtir.','width'),
  item('I left both prints by the open window.','One|of the corners|seems|to have|curled|in the|damp|air','Seems to have curled, daha önce olmuş bir değişiklik hakkında izlenim bildirir.','curling'),
  item('The labels on these two prints look almost identical.','[Which one]|has|the|artist’s|signature|just|below|[the image]?','Which one sorunun öznesidir. Just below the image imzanın yerini belirtir.','does'),
  item('Why is this sheet tucked behind the print?', 'It|protects|the|signed|surface|from|rubbing|against|the backing','Protect ... from rubbing, bir yüzeyin sürtünmesini önlemeyi anlatır.','rub'),
  item('The collector wants to see the print outside its frame.','[We can]|remove|it|once|[the curator]|has|found|a|clean|work surface','Once, temiz bir yüzey bulunduğunda baskının çıkarılabileceğini belirtir.'),
  item('Can I use these clips on both sides of the board?','You|only|need|one|at|each end|of the|top edge','At each end, üst kenarın her iki ucuna birer klips koyulacağını belirtir. Only, one at each end öbeğinin önüne de gelebilir.',undefined,[[0,2,1,3,4,5,6,7]]),
  item('One of the loan forms gives a different return date.','[I]|cannot|remember|which|date|the|coordinator|gave|us|yesterday','Which date yan sorunun nesnesi, the coordinator ise gave fiilinin öznesidir. Yesterday, gave us önünde de kullanılabilir.',undefined,[[0,1,2,3,4,5,8,6,7]]),
  item('I have never carried a print this large on a bicycle.','It|would|be|safer|[to carry]|the|print|under|one arm|on foot','It would be safer to carry, daha güvenli taşıma biçimini önerir. Son iki öbek yer değiştirebilir.',undefined,[[0,1,2,3,4,5,8,6,7]]),
 ]],
 ['Opening a Repair Café',[
  item('I dropped off my lamp while you were finding a parking space.','[Did]|the|volunteer|mention|how|long|the repair|might|take?','Did the volunteer mention ana sorudur. How long the repair might take yan sorudur.','takes'),
  item('The replacement switch looks almost the same as the old one.','[We should]|check|the|model|number|before|fitting|the|new switch','Before fitting, yeni parçayı takmadan önce yapılacak kontrolü belirtir.','fit'),
  item('Is there anything left to do before opening the workshop?','All|the|tools|need|to be|counted|and|put away','Need to be counted and put away, aletler üzerinde yapılacak iki işlemi edilgen olarak bağlar.','putting away'),
  item('The screw keeps turning without coming out.','Try|holding|the|nut|still|with|a pair|of|pliers','Try holding bir çözüm yolu önerir. Still, somunun sabit tutulacağını belirtir.','held'),
  item('We have several people waiting with broken radios.','[I will]|open|another|workbench|as soon as|[the electrician]|gets|back|from lunch','As soon as, ikinci tezgâhın ne zaman açılacağını belirtir.'),
  item('This is the only outlet near the door.','[Unplugging]|the|heater|first|would|leave|enough|room|for|both|chargers','Unplugging the heater first özne öbeğidir. Enough room for both chargers, iki şarj cihazı için yeterli yeri ifade eder.'),
  item('The repair is free, but we do need a replacement fuse.','Would|you|mind|paying|for|the|part|at|the front desk?','Would you mind paying kibar bir ricadır. Pay for, ücretin neye ait olduğunu belirtir.','to pay'),
  item('I have put matching labels on the batteries.','Each|pair|should|go|into|a|separate|drawer|[for testing]','Each pair tek tek her çifti belirtir. Into, çekmeceye yerleştirme yönünü gösterir.','apart'),
  item('The drill was here when I cleared the table.','[Do you]|know|whether|the next|group|borrowed|it|without|signing|the sheet?','Whether the next group borrowed it dolaylı sorudur. Without signing, kayda geçirmeden ödünç alma anlamı verir.'),
  item('Does this box have everything we need to replace the handles?', '[It contains]|neither|the|new|parts|nor|the|tools|[needed to fit them]','Neither ... nor, kutunun iki grubu da içermediğini belirtir. Needed to fit them, hangi aletlerden söz edildiğini gösterir.','or'),
 ]],
 ['Setting Up a Seed Swap',[
  item('The paper packets all look empty from the outside.','[You can]|hold|each|packet|up|to the|light|to|check','Hold ... up, paketi kaldırmayı anlatır. To check eylemin amacını verir.'),
  item('I could not make out the writing on this label.','Someone|may|have|written|the|variety|name|in|pencil','May have written geçmişe dönük olasılık bildirir. In pencil kullanılan yazma aracını belirtir.','wrote'),
  item('Will we be able to use the courtyard tomorrow?', 'It|depends|on|whether|the|caretaker|can|unlock|the side gate','Depends on whether, avluyu kullanabilmenin hangi koşula bağlı olduğunu belirtir.','unlocks'),
  item('The smallest packets keep getting lost behind the larger ones.','[Could we]|put|them|on|a|tray|of|their own?','A tray of their own, küçük paketlere ayrılmış ayrı bir tepsi anlamına gelir.'),
  item('I do not want anyone taking more than they can plant.','We|could|limit|each|visitor|to|three|packets|per visit','Limit someone to, bir kişinin alabileceği miktara sınır koyar.','taking'),
  item('The table by the door has room for another basket.','[That would]|be|a|good|place|to|put|the|empty envelopes','A good place to put, zarfları bırakmak için uygun yeri belirtir.'),
  item('I told Sam we would have extra labels at the swap.','[She asked]|if|someone|could|bring|a|thick|marker|as well','If someone could bring, aktarılan dolaylı sorudur. As well, etiketlere ek olarak kalem istendiğini belirtir.','brings'),
  item('These tomato seeds are from the same plant.','[Then]|there|is|little|point|in|putting|them|in separate packets|for the swap','Little point in putting, bu işlemden pek yarar beklenmediğini anlatır.','to put'),
  item('I cannot remember who set aside these herb seeds.','[Are these]|the|packets|that|your|neighbor|saved|[for us]?','Are these ana soru sırasıdır. That your neighbor saved, söz konusu paketleri tanımlar.','saving'),
  item('Would a photograph help people identify the flowers?', 'A|close-up|of|the petals|[with the name underneath]|would|make|identification|easier','A close-up yakından çekilmiş fotoğraftır. Make identification easier, tanımayı kolaylaştırmayı ifade eder.','easily'),
 ]],
 ['Running a Community Radio Hour',[
  item('A loud fan can be heard at the start of the interview.','[Would it]|be|possible|to|cut|out|just|the|first|few seconds?','Cut out, kaydın belirli bir bölümünü çıkarmaktır. Just, çıkarılacak kısmı sınırlar.','cutting'),
  item('Our guest can only stay for the first half of the program.','[We could]|take|the|listener|questions|while|[the guest]|is|still|here','While the guest is still here, soruların konuk ayrılmadan ele alınmasını belirtir.'),
  item('This microphone is picking up a lot of tapping.','Could|you|move|it|away|from|the|edge|of the desk?','Move it away from, mikrofonu bir yerden uzaklaştırmayı ister.','moves'),
  item('I have never introduced a guest live on air.','[Keep]|your|introduction|short|and|practise|it|out loud|beforehand','Keep your introduction short, girişin kısa tutulmasını ister. Beforehand, provanın önceden yapılacağını belirtir.',undefined,[[0,1,2,3,4,5,7,6]]),
  item('The sound engineer sent a new version of the recording.','Did|she|say|[whether]|the|background|noise|had|been|removed?','Did she say ana sorudur. Whether yan cümlesinde had been removed geçmiş edilgen yapıdır.','being'),
  item('Can you read the announcement again at the end?', '[I can]|leave|a|little|time|for|it|after|the final song','Leave time for, duyuruya süre ayırmayı anlatır.','left'),
  item('Why are these two recordings saved with different names?', 'The|longer|one|has|not|yet|been|edited|for broadcast','Has not yet been edited, düzenleme işinin henüz yapılmadığı anlamına gelir. Yet en sonda da kullanılabilir.','editing',[[0,1,2,3,4,6,7,8,5]]),
  item('I found an old interview while organizing the station archive.','[Is this]|the|interview|that|the|previous|host|recorded|on location?','That the previous host recorded, arşivdeki röportajın hangisi olduğunu belirtir.'),
  item('The names on this list are difficult to pronounce.','[I’d rather]|hear|a|short|recording|than|guess|the|pronunciation|[on air]','Would rather hear ... than guess, iki seçenek arasındaki tercihi anlatır. İki fiil de yalındır.','guessing'),
  item('Would putting a screen around the microphone help?', '[It would]|make|the|voices|easier|to hear|during|the call','Make the voices easier to hear, seslerin daha kolay duyulmasını ifade eder.','hearing'),
 ]],
 ['Sharing a Ceramics Studio',[
  item('I am having trouble lifting this bowl off the wheel.','[Wait]|for|the|clay|to|firm up|a little|before|moving it','Wait for the clay to firm up, kili hareket ettirmeden önce biraz sertleşmesini beklemeyi anlatır.','firms up'),
  item('The shelf next to the glaze samples is always crowded.','[The lower shelf has]|as|much|room|as|the top one|for|finished pieces','As much room as, iki rafın eşit miktarda alan sunduğunu belirtir.','many',[[0,1,2,5,6,3,4]]),
  item('The kiln schedule has changed since I signed up.','[Can you]|check|whether|the|instructor|moved|my|pieces|to the|next batch?','Whether the instructor moved, kontrol edilecek konuyu düz yan cümle sırasıyla belirtir.','moves them'),
  item('This bag of clay is much heavier than I expected.','[Would you]|mind|helping|me|carry|it|as far as|the|workbench?','Would you mind helping kibar bir ricadır. Help me carry, yardım edilen eylemi belirtir.','helped'),
  item('My first mug cracked right after firing.','The|walls|might|have|been|too|thin|near|the handle','Might have been, daha önceki duruma ilişkin olasılık bildirir.','was'),
  item('Why is there a red tag on the drying rack?', 'It|shows|which|shelf|the|assistants|cleared|for|new work','Which shelf, cleared fiilinin nesnesidir. The assistants, yan sorunun öznesidir.'),
  item('I keep getting clay on my sleeves.','[Have you considered]|wearing|a|smock|with|long|sleeves|[just for studio work]?','Considered wearing, değerlendirilen seçeneği belirtir. Just for studio work, önlüğün kullanımını sınırlar.','to wear'),
  item('The instructor asked us to store the brushes somewhere cool.','Would|the|cupboard|[by the sink]|be|cool|enough|for them?','Would the cupboard ... be soru sırasıdır. Cool enough, gerekli serinlik düzeyini belirtir.','cooler'),
  item('The studio is fully booked until the afternoon.','[I can]|start|trimming|my|bowls|when|[the morning group]|finishes|using|the wheel','When the morning group finishes, işe başlamak için zaman sınırını belirtir.'),
  item('The little handles keep falling off while I work.','You|may|need|to|press|them|more|firmly|into|the clay','May need to, gerekebilecek bir işlemi belirtir. More firmly, bastırma biçimini niteler.'),
 ]],
 ['Organizing a Clothing Exchange',[
  item('There are three boxes of coats beside the entrance.','[Did you]|check|which|ones|the|organizers|want|to|put out|first?','Which ones yan sorunun nesnesi, the organizers yan sorunun öznesidir.','wants'),
  item('This jacket has a stain on the inside pocket.','It|might|come|out|after|a|wash|with|cold water','Come out, lekenin çıkmasını anlatır. With cold water, yıkama yöntemini belirtir.','came',[[0,1,2,3,7,8,4,5,6]]),
  item('The clothes rails are starting to lean to one side.','[Try]|spreading|the|heavier|coats|across|both|rails|instead','Try spreading bir çözüm dener. Across both rails, ağırlığın iki askılığa dağıtılmasını belirtir.','spread'),
  item('We need the hall empty before the evening class.','[I can]|take|the|remaining|boxes|away|once|[the last visitor]|has|left','Once the last visitor has left, kutuların ne zaman götürülebileceğini belirtir.'),
  item('Someone has put a pair of wet boots on the table.','Could|you|move|them|onto|the|mat|by|the door?','Move them onto, botların bir yüzeye taşınmasını ister.','moves'),
  item('I am not sure this scarf belongs in the exchange.','It|looks|too|worn|to|put|out|with|the others','Too worn to put out, atkının sergilenemeyecek kadar yıpranmış olduğunu belirtir.'),
  item('The new volunteers are waiting for instructions.','[We should]|show|them|where|each|size|goes|on|the rack','Where each size goes, gönüllülere gösterilecek yeri belirtir.','go'),
  item('The mirrors are hard to see from the changing area.','[We could]|make|them|easier|to|find|with|a sign','Make them easier to find, aynaların daha kolay bulunmasını anlatır.','finding'),
  item('What should I do with these empty hangers?', '[They]|are|supposed|to|go|on|the|rail|nearest|[the fitting area]','Are supposed to go, askıların bırakılması gereken yeri belirtir.'),
  item('I cannot finish sorting all of these shirts before lunch.','[Would you]|mind|giving|me|a|hand|with|the|last box?','Would you mind giving me a hand, yardım istemenin kibar bir yoludur.','gave'),
 ]],
 ['Preparing a Skywatch',[
  item('The chart is nearly impossible to read in the dark.','[You could]|use|a|small|red|flashlight|to|read|it','To read it, kırmızı ışığın hangi amaçla kullanılacağını belirtir.','reading'),
  item('The sky is clear now, but there are clouds on the horizon.','[Do you know]|whether|the|clouds|are|expected|to reach|us|soon?','Whether the clouds are expected, dolaylı bir tahmin sorusudur. Are expected edilgendir.','expecting'),
  item('Can I point the telescope through that gap in the trees?', 'You|may|have|to|move|the|tripod|slightly|to the left','May have to olası gerekliliktir. Slightly, yapılacak hareketin küçük olduğunu belirtir.',undefined,[[0,1,2,3,7,4,5,6,8],[0,1,2,3,4,5,6,8,7]]),
  item('I cannot get a clear image without touching the lens.','[Are you]|sure|this|is|the|right knob|for|adjusting|the|focus?','Are you sure ana sorudur. This is the right knob, emin olunması istenen bilgiyi düz sırada verir.','adjust'),
  item('The field will be locked before we finish packing up.','[We should]|move|our|bags|outside|before|[the ranger]|closes|the|gate','Before the ranger closes the gate, çantaları çıkarmanın zaman sınırını verir.','close'),
  item('I have never looked through a telescope this powerful.','[Your eye]|should|be|close|to|the|lens|without|actually|touching|it','Close to gerekli yakınlığı, without touching ise kaçınılacak teması belirtir. Actually farklı konumlarda vurgu yapabilir.',undefined,[[0,1,2,3,4,5,6,8,9,7],[0,7,1,2,3,4,5,6,8,9]]),
  item('Why have you brought an extra notebook?', 'I|want|to|keep|a|separate|record|of|each observation','Keep a record of, her gözlemin kaydını tutmayı anlatır.'),
  item('I can see two bright objects just above the trees.','[Could you]|tell|me|which|one|the|instructor|called|a|planet?','Which one yan sorunun nesnesidir. The instructor, called fiilinin öznesidir.','calls it'),
  item('The breeze keeps making the top-heavy telescope shake.','[It would be]|better|to|set|it|up|behind|the wall','Set it up, teleskopu kurmayı anlatır. Behind the wall kurulacağı yeri gösterir.','setting'),
  item('The large telescope takes too long to pack away.','[We could]|take|the|smaller|one|with|us|next time','The smaller one, daha küçük teleskopu ifade eder. With us, yanımızda götürmeyi belirtir.','took'),
 ]],
 ['Managing a Shared Kitchen',[
  item('The fridge is crowded with containers that look exactly alike.','[Could we]|write|our|names|on|the|lids|with|a marker?','Write ... on, yazının konacağı yüzeyi belirtir. With a marker, kullanılan aracı belirtir. İki edat öbeği yer değiştirebilir.','wrote',[[0,1,2,6,7,3,4,5]]),
  item('The smell is still there after cleaning.','[The drain]|may|need|to be|cleared|from|under|the sink','May need to be cleared, gerekebilecek bir temizliği edilgen biçimde belirtir.','clearing it'),
  item('We are still waiting for the new safety signs.','[I asked]|whether|the|office|could|print|a|temporary|notice|for us','Whether the office could print, aktarılan dolaylı sorudur. For us, duyurunun kim için basılacağını belirtir.'),
  item('The mixing bowl slides every time I stir the batter.','[Try]|putting|a|damp|cloth|under|it|[to keep it still]','Try putting bir yöntem önerir. To keep it still, bezin amacını belirtir.','put'),
  item('Can I use this container to store dry rice?', 'It|is|not|quite|big enough|to|hold|the|whole bag','Not quite big enough, gereken kapasitenin biraz altında olduğunu belirtir.'),
  item('There are visitors using the kitchen this afternoon.','[We can]|wash|the|large|trays|after|[the visitors]|have|finished|cooking','After the visitors have finished cooking, yıkamanın hangi işten sonra yapılacağını belirtir.','has'),
  item('What should we do about the chipped plates?', 'They|need|to be|taken|off|the|shelf|for|safety','Need to be taken off, tabakların raftan alınması gerektiğini belirtir.','takes'),
  item('I have not opened this packet yet.','[Keep it sealed]|rather|than|opening|it|just|to|check|the contents','Keep it sealed paketi kapalı tutmayı, rather than opening ise kaçınılacak ikinci seçeneği belirtir.','open'),
  item('Someone left a large pot by the sink.','[Do you]|know|who|the|coordinator|asked|to|bring|the|pot?','Who, asked fiilinin nesnesidir. The coordinator, yan sorunun öznesidir.','asks them'),
  item('This drawer is too shallow for the bigger utensils.','[Put]|the|longest|ones|in|the|rack|beside|the stove','The longest ones, en uzun gereçleri belirtir. Beside the stove, rafın yerini verir.'),
 ]],
 ['Making a Stop-Motion Film',[
  item('The clay figure keeps falling over between shots.','[Have you]|tried|putting|a|little|wire|inside|its|legs?','Tried putting, denenen yöntemi belirtir. Inside its legs, telin yerleştirileceği yeri gösterir.','put'),
  item('I cannot tell whose camera we are using for this scene.','Did|the|director|say|which|camera|[the studio]|lent|us|this week?','Which camera yan sorunun nesnesidir. The studio, lent fiilinin öznesidir.','did lend'),
  item('There is a bright patch of sunlight in the corner.','We|could|block|it|with|a|sheet|of|black paper','Could block bir çözüm önerir. With a sheet of black paper, kullanılacak aracı belirtir.'),
  item('The background looks a bit empty in the wide shot.','[How about]|hanging|a|small|picture|just|above|[the clock on the wall]?','How about hanging bir öneridir. Just above the clock, resmin yerini belirtir.','to hang'),
  item('Someone moved the tripod while we were out of the room.','[It might]|be|hard|to|line|it|up|with|the|earlier shots','Line it up with, çekimlere göre yeniden hizalamayı anlatır.'),
  item('Why did you put dots of tape on the floor?', 'They|mark|where|the|models|need|to|stand|for|each shot','Where the models need to stand, bantların neyi gösterdiğini belirtir.'),
  item('The character appears to move too quickly at the end.','Adding|a|few|[more frames]|between|those two movements|should|slow|it|down','Adding a few more frames, cümlenin özne öbeğidir. Slow it down, hareketi yavaşlatmayı anlatır.','slows'),
  item('The lights get very warm after a few minutes.','[We should]|switch|them|off|during|the|longer|breaks','Switch them off, lambaları kapatmaktır. During, kapatmanın geçerli olduğu aralığı belirtir.','switching'),
  item('The narrator needs to listen to the final cut first.','[We’ll]|record|the|voice-over|once|[the editor]|has|sent|the|finished version','Once the editor has sent, ses kaydının hangi işten sonra yapılacağını belirtir.','have'),
  item('I am running out of space on my memory card.','[You can]|save|the|unused|photos|on|a|separate|drive','Save ... on a drive, fotoğrafları başka bir sürücüde saklamayı anlatır.'),
 ]],
 ['Getting a Rehearsal Room Ready',[
  item('The bass sounds much louder near the door.','[Could you]|check|whether|the|speaker|is|facing|the|back wall?','Whether the speaker is facing, kontrol edilecek yönü belirtir. Is facing, o andaki yönelimi anlatır.','face'),
  item('The drummer cannot see the lead singer from that corner.','[We could]|move|the|kit|a little|closer|to|the center','A little closer, küçük bir konum değişikliği önerir.','closest'),
  item('The room echoes whenever we play quietly.','[A thick blanket]|behind|the empty chairs|might|make|the|echo|less|noticeable','Might make ... less noticeable, yankının daha az fark edilebilir olabileceğini ifade eder.','made'),
  item('The previous band left a spare cable on the floor.','[I wonder]|whether|the|guitarist|left|it|there|on|purpose','Whether the guitarist left it there, merak edilen durumu belirtir. On purpose, kasıtlı olarak demektir.'),
  item('We only have a few minutes to practise that difficult ending.','[Let’s]|play|the|last|eight|bars|at|a|slower|speed','Let’s play, ortak bir öneridir. At a slower speed, çalma hızını belirtir.'),
  item('Which of the two corners should I use for the stands?','[Either corner]|would|do|as long as|we|keep|the|exit|clear','Either corner iki köşeden herhangi birini belirtir. As long as, çıkış yolunun açık tutulması koşulunu verir.'),
  item('What should I do if the room gets stuffy?', 'You|might|need|to|open|the|side|door|a little','Might need to, gerekebilecek bir işlemi belirtir. A little, kapının ne kadar açılacağını anlatır.','opening'),
  item('The music director is bringing another group through here.','[We’ll]|finish|adjusting|the|stands|before|[the other musicians]|arrive|for|their rehearsal','Before the other musicians arrive, düzenlemeyi bitirmek için zaman sınırını belirtir.','arrives'),
  item('This stand keeps slipping down during the song.','Could|you|tighten|the|knob|[just below]|the|music rest?','Tighten the knob, düğmeyi sıkma isteğidir. Just below the music rest, düğmenin yerini belirtir.','tightened'),
  item('The floor is crowded with cases near the piano.','[It would be]|safer|to|stack|the|empty ones|against|the wall','It would be safer to, daha güvenli yerleştirme önerir. Against the wall, kasaların dayanacağı yüzeyi belirtir.','stacked'),
 ]],
];

export const novemberOriginalSentenceSets=rows.map(([title,items],index)=>{
 const id='writing-sentence-balanced-'+String(45+index).padStart(3,'0');
 return {
  id,title,topic:title,taskId:'writing.sentence',contentVersion:1,status:'published',
  seconds:360,timerSeconds:360,mixedStructure:true,practiceLevel:'Orta',
  originalBatch:'2026-11-18-partitioned',
  difficultyNote:'019–021 orta düzey alıştırma referansı. ETS zorluk ölçümü değildir.',
  review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-18',method:'Özgün yazım ve editoryal cevap anahtarı incelemesi.'},
  items:items.map((entry,i)=>({...entry,id:id+'-q'+String(i+1).padStart(2,'0'),contentVersion:1})),
 };
});
