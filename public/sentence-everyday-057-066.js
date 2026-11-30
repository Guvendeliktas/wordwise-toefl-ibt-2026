import {q} from './sentence-authoring.js';

// Each line is an independent conversation. Brackets mark text supplied in the answer.
function everydayItem(line){
 const [context,response,explanation,extra,alternativeText]=line.trim().split(/ *~ */);
 const suffix=response.endsWith('?')?'?':'.';
 const chunks=[];
 const layout=response.replace(/\?$/,'').split('|').map(piece=>{
  if(piece.startsWith('['))return piece.slice(1,-1);
  chunks.push(piece);
  return chunks.length-1;
 });
 const alts=alternativeText?.split(';').map(order=>order.split(',').map(Number));
 return q(context,chunks.join('|'),'Cümle yapısı',explanation,{
  suffix,extra,alts,layout:layout.some(part=>typeof part==='string')?layout:undefined,
 });
}

const sets=[
`
I left my keys on the bus this morning. ~ [Have you]|asked|the driver|to|check|under|the seat|by the door? ~ Ask the driver to check yapısında kontrolü yapacak kişi şofördür. ~ checking
I cannot find anything on TV worth watching. ~ We|could|watch|the film|that|you|recorded|on|Sunday ~ You recorded, hangi filmden söz edildiğini belirtir. ~ records
The milk tastes strange even though I bought it yesterday. ~ It|may|have|gone|bad|before|you|opened|the carton ~ May have gone, geçmişte olmuş olabilecek bir değişikliği anlatır. ~ went
The parcel will not fit in that bag. ~ [What about]|using|the larger|one|with|the|long|handles? ~ What about sonrasında using gelir. The larger one daha büyük çantayı belirtir. ~ to use
The baby's asleep, and your phone keeps ringing. ~ [Could you]|turn|the sound|off|without|ending|the call? ~ Turn the sound off, sesi kapatmak demektir. Off, the sound önüne de gelebilir. ~ ended ~ 0,2,1,3,4,5
Do we need to take the car to the bakery? ~ It’s|close|enough|to|walk|there|and|back|before lunch ~ Close enough to walk, yürümek için yeterince yakın olduğunu söyler.
I thought the gym was opening later today. ~ [Do you know]|whether|the opening|time|has|been|changed|again? ~ Whether ile başlayan yan soruda özne yardımcı fiilden önce gelir. ~ being
I couldn't hear you over the music. ~ [I said]|we|should|move|our|chairs|closer|to|the window ~ Said sonrasında we should move düz cümle sırasıyla gelir.
This lid is stuck. I can't get a good grip. ~ Try|wrapping|a|dry towel|around|it|before|turning|it ~ Try wrapping bir yöntem önerir. Before sonrasında turning gelir. ~ wrapped
We already bought drinks for the whole group. ~ [There’s no point]|in|buying|another|bottle|just|for|the two of us ~ No point in buying, yeni bir şişe almaya gerek olmadığını anlatır.
`,
`
I see two bills in the mailbox. Only one is ours. ~ Which|one|has|our|name|printed|at|the top? ~ Which one öznedir. Printed at the top, ismin nerede yazılı olduğunu söyler. ~ does
You left before I could show you my new shoes. ~ I|would|have|stayed|longer|if|I had|known|about them ~ Would have stayed, geçmişte gerçekleşmeyen seçeneği anlatır. ~ knew ~ 5,6,7,8,0,1,2,3,4
The last train left while we were still eating. ~ [Did you check]|when|the first|bus|leaves|in|the morning? ~ When yan sorusunda the first bus özne, leaves fiildir. ~ does
I need to wash this sweater without stretching it. ~ [Is it better]|to|wash|it|by hand|or|use|a|gentle cycle? ~ Or, iki yıkama yöntemini birbirine bağlar.
Why are you bringing an umbrella? It's sunny. ~ [I’d rather]|carry|it|all|day|than|get|soaked|later ~ Would rather carry ... than get, iki seçenek arasındaki tercihi belirtir. ~ getting
The neighbor asked us to turn the music down. ~ We|can|still|listen|to|it|with|the|windows closed ~ With the windows closed, dinleme sırasında pencerelerin kapalı olduğunu belirtir. ~ opened
Can I invite Maya to dinner, or have you already asked her? ~ I|asked|her|whether|she|was|free|on|Friday ~ Asked her whether, birine bir şey sorulduğunu bildirir. ~ is being ~ 7,8,0,1,2,3,4,5,6
These fries are getting cold. ~ [They’d taste]|better|if|you|heated|them|up|for|a minute ~ Heated up, yeniden ısıtmak demektir. Up, them sonrasında gelir.
I'm about to post that photo of us. ~ Could|you|send|it|to me|first|so|I|can|see it? ~ So, fotoğrafı gönderme isteğinin amacını anlatır. First, gönderme bölümünde veya see it sonrasında kullanılabilir. ~ saw ~ 0,1,2,3,5,4,6,7,8,9;0,1,2,3,4,6,7,8,9,5
It's your turn to choose a movie tonight. ~ [Anything is fine]|as long as|it|doesn’t|last|more|than|two hours ~ As long as, seçimin tek koşulunu belirtir. ~ lasting
`,
`
Someone has left the front door wide open. ~ [It should have]|been|locked|before|the last|person|left|the house ~ Should have been locked, kapının daha önce kilitlenmesi gerektiğini belirtir. ~ locking
The bus stop is on the other side of the road. ~ How|are|we|supposed|to|get|there|without|crossing|here? ~ How are we supposed to get, yöntemi sorar. Without sonrasında crossing gelir. ~ cross
Did you like the soup I brought? ~ It|could|use|a little|more|salt,|but|it’s|pretty good ~ Could use a little more salt, biraz daha tuzun iyi olacağını dile getirir.
I've sent the same message twice by mistake. ~ You|can|delete|the one|that|they|haven’t|read|yet ~ That they haven’t read yet, silinebilecek mesajı belirler. ~ still read ~ 0,1,2,3,4,5,6,8,7
I didn't realize this ticket was only for one person. ~ [Do we need]|to|buy|another|one|before|getting|on|the bus? ~ Before getting on, bilet alma işinin zamanını belirtir. ~ got
Where can I leave my wet shoes? ~ [The mat]|next|to|the door|is|big enough|for|both|pairs ~ Big enough for both pairs, paspasın kapasitesini belirtir.
This is the second time our food has arrived cold. ~ [We should]|tell|the restaurant|what|happened|instead of|ordering|from|somewhere else ~ Instead of ordering, başka yerden siparişe karşı bir seçenek sunar. ~ to order
I know you were using the blue towel. Sorry, I washed it. ~ It|was|already|dirty|by|the time|you|picked it up ~ By the time, havlunun hangi zamana kadar kirlenmiş olduğunu gösterir. ~ picks it up
Why can't you come on Saturday? ~ [I promised]|to|help|my sister|move|some|boxes|into|her new place ~ Promised to help verilen sözü, help my sister move yapılan yardımı anlatır.
I paid for both coffees. You can get the next ones. ~ [Thanks,]|I|was|just|about|to|look|for|my wallet ~ Be about to, bir işi yapmak üzere olmak demektir. ~ looked
`,
`
There's a line outside, and I think we're at the wrong door. ~ [Could you]|ask|someone|which|entrance|we|are|supposed|to use? ~ Which entrance, yan sorunun nesnesidir. We are supposed to use düz söz dizimidir. ~ use it
I can't get this sticker off the glass. ~ [A little]|warm water|might|make|it|easier|to|peel|off ~ Make it easier to peel off, etiketi çıkarmayı kolaylaştırmayı anlatır. ~ peeling
Why are you leaving your jacket in my car? ~ I|won’t|need|it|again|until|we|drive|home ~ Until, ceketin yeniden ne zaman gerekeceğini belirtir. ~ drove
I don't feel like cooking anything complicated tonight. ~ [We could]|make|toast|or|heat|up|the|leftover|rice ~ Or, iki yemek seçeneğini birbirine bağlar. Up, the leftover rice sonrasına da gelebilir. ~ heated ~ 0,1,2,3,5,6,7,4
The shop forgot to put the receipt in the bag. ~ Would|it|be|possible|to|get|a|copy|by email? ~ Would it be possible to get, kibar biçimde bir kopya ister. ~ getting
Sam says he can give both of us a lift. ~ That|would|save|us|from|having|to|take|two buses ~ Save us from having to take, iki otobüse binme zorunluluğundan kurtarmayı anlatır. ~ have
I don't see the spare key where it usually is. ~ [I wonder]|whether|your|brother|put|it|back|after|using it ~ Whether ile başlayan bölüm merak edilen durumu aktarır. ~ puts back
Where do I put the plates after the party? ~ [Please]|stack|the smaller|ones|on top of|the|larger|ones ~ The smaller ones, daha küçük tabakları belirtir. On top of konumu verir.
I have two pairs of shoes, but one gets wet easily. ~ [The other pair]|should|keep|your feet|dry|on|the way|home ~ Keep your feet dry, ayaklarının kuru kalmasını anlatır. ~ drying
I hope this chair is free. The rest are taken. ~ [As far as I know,]|nobody|has|been|sitting|there|since|lunch ~ Since lunch, durumun öğle yemeğinden beri sürdüğünü belirtir.
`,
`
We can meet either at my place or at yours. ~ It|would|be|easier|for|both of us|to|meet|at yours ~ Easier for both of us to meet, iki kişi için daha kolay seçeneği anlatır. ~ meeting
Why are the lights off in the hallway? ~ I|think|the|neighbor|turned|them|off|by|mistake ~ I think sonrasında the neighbor turned düz cümle sırası kullanılır. ~ turning ~ 0,1,2,3,7,8,4,5,6
This chair feels loose when I sit down. ~ [I wouldn’t]|use|it|again|until|someone|has|checked|the legs ~ Until someone has checked, sandalyeyi yeniden kullanmanın koşulunu belirtir. ~ have
I've never tried this sauce. Is it spicy? ~ [It’s less]|spicy|than|the|one|we|had|last|night ~ Than, sosu dün akşamkiyle karşılaştırır. We had, hangi sosun kastedildiğini gösterir.
My headphones aren't charging even though I plugged them in. ~ [Have you]|tried|using|a different|cable|to|see|if that helps? ~ Have you tried using, denenebilecek bir yöntemi sorar. If that helps, neyin kontrol edildiğini gösterir. ~ used
We have only one clean glass left. ~ Could|you|bring|two|more|from|the|cupboard|above the sink? ~ Two more, iki ek bardak demektir. From, alınacak yeri gösterir. ~ to
Is it a long walk from the station to your house? ~ [It takes]|about|ten minutes|if|you|go|through|the|park ~ If you go through the park, süre tahmininin hangi güzergâh için geçerli olduğunu söyler.
My glasses keep slipping off when I look down. ~ [You may need]|to|have|the frames|adjusted|at|the shop|again ~ Have the frames adjusted, çerçevenin ayarını yaptırmak demektir. Again farklı konumlarda kullanılabilir. ~ adjusting ~ 6,0,1,2,3,4,5;0,1,2,3,6,4,5
The grapes are still in the bag from the store. ~ [Wash them]|before|putting|them|in|the bowl|for|everyone ~ Before putting, üzümler servis edilmeden önce yapılacak işi belirtir.
That door won't shut unless I push it hard. ~ Would|you|mind|showing|me|how|to|close|it|properly? ~ Mind showing kibar bir ricanın parçasıdır. How to close it, istenen yöntemi belirtir. ~ to show
`,
`
Is that your bike leaning against the fence? ~ [Mine is]|the|one|with|a|basket|attached|to|the front ~ Attached to the front, sepetin yerine işaret eder. ~ attaching
I'm about to buy two tickets, but I don't know your plans. ~ [Can you wait]|until|I|find out|what|time|my|class|ends? ~ What time my class ends, sınıfın bitiş zamanını soran dolaylı yapıdır. ~ does
The apples at this shop cost twice as much. ~ They|don’t|look|any|fresher|than|the ones|at the market ~ Any fresher than, belirgin bir tazelik farkı olmadığını söyler. ~ freshest
I spilled water on my shirt right before the call. ~ [You could]|change|into|the clean|one|I|left|on|the bed ~ I left on the bed, hangi gömleğin kastedildiğini belirtir.
We're nearly out of cat food. ~ [Remind me]|to|pick|some|up|on|my|way|back ~ Remind me to, hatırlatılacak eylemi belirtir. Pick some up, biraz alıp getirmek demektir. ~ picking
I still have your charger. Do you want it today? ~ You|can|keep|it|until|the|new|one|arrives ~ Until, şarj aletinin ne zamana kadar kalabileceğini belirtir. ~ arrive
The café is too noisy for me to make this call. ~ [Would it help]|to|step|outside|for|a few|minutes? ~ Would it help to, bir önerinin faydasını sorar. ~ stepping
The cake is still warm. Can I put it in the box? ~ [Let it]|cool|a little|before|putting|the|lid|on ~ Let it cool, soğumasına izin vermek demektir. A little, lid öncesindeki bekleme miktarını belirtir. ~ cooled
I'm going to take the stairs. The lift is taking ages. ~ [So am I,]|unless|the|lift|gets|here|in|the next minute ~ So am I aynı seçimi belirtir. Unless, bunun hangi durumda değişeceğini söyler. ~ getting
I got to the shop just as they were closing the doors. ~ [Did they]|let|you|buy|anything|before|sending|everyone|out? ~ Let you buy yapısında buy yalındır. Before sending, zaman ilişkisi kurar. ~ to buy
`,
`
What happened to the banana bread? There was some left this morning. ~ Our|guests|must|have|eaten|the rest|after|we|went out ~ Must have eaten geçmiş bir olay hakkında güçlü tahmin bildirir. ~ ate
The zipper on my coat keeps catching. ~ [Have a look]|at|the cloth|caught|between|the|two|sides ~ Caught between, hangi kumaş parçasından söz edildiğini belirtir. ~ catching
The rain has stopped, but the dog is still soaking wet. ~ [We should]|dry|him|off|before|letting|him|onto|the sofa ~ Dry him off, köpeği kurulamaktır. Before letting, sonraki eylemi belirtir. ~ let
I meant to call Kim, but her number has changed. ~ [Could you tell me]|whether|she|sent|us|the|new|one? ~ Whether she sent, aranan bilginin içeriğini belirtir. ~ sends us
I can pick you up after work, but I won't have much time to wait. ~ [I’ll be]|ready|to|leave|by|the time|you|get|here ~ By the time, hazır olmanın son zamanını gösterir. ~ got
Can I use your bag to carry the bottles? ~ [You can]|borrow|it|as long as|you|don’t|put|anything|sharp|inside ~ As long as, ödünç almanın koşulunu belirtir. ~ putted
There are too many pages to print at home. ~ Why|don’t|we|get|them|printed|at|the shop|instead? ~ Get them printed, sayfaları başka bir yerde bastırmayı anlatır. ~ printing
The second bottle costs less if you buy both together. ~ [That’s handy.]|I|was|going|to|buy|two|anyway ~ Was going to, daha önceki niyeti anlatır.
Your name is hard to read on the list. ~ [Would you mind]|writing|it|again|in|larger|letters? ~ Mind writing kibar bir rica kurar. In larger letters yazım biçimini belirtir. ~ to write
The desk is just a little too tall to fit upright in the van. ~ We|could|take|the|legs|off|to|make|it|shorter ~ Take the legs off, ayakları sökmek demektir. Off, the legs önüne de gelebilir. ~  ~ 0,1,2,5,3,4,6,7,8,9
`,
`
Someone is waiting for you outside the building. ~ [Did they say]|how|long|they|would|be|able|to|wait? ~ How long ile başlayan bölüm, bekleme süresini dolaylı olarak sorar. ~ waiting
I keep forgetting to turn off the light in the hall. ~ [You could]|put|a|small|note|right|beside|the|switch ~ Right beside, notun tam olarak nereye konacağını belirtir. ~ under it
I don't want to carry all these coins around. ~ Why|not|leave|them|in|the jar|on|the shelf? ~ Why not leave, bir öneridir. In the jar, bırakılacak yeri belirtir. ~ leaving
It's hard to concentrate with that window open. ~ [Would you]|like|me|to|close|it|for|a while? ~ Would you like me to, başka biri için bir şey yapmayı teklif eder. ~ closing
Did you remember to bring something to write with? ~ [I have]|a|pen|that|you|can|use|for|the form ~ That you can use, kalemin ne için kullanılabileceğini belirtir.
The ice cream has started to melt. ~ [Put it]|in|the freezer|before|it|gets|too|soft|to serve ~ Before it gets, işin hangi duruma gelmeden yapılacağını söyler. ~ get
We already have a blue cup. I was hoping for another color. ~ [The green one]|is|almost|the|same|size|as|the blue|one ~ The same size as iki bardağın boyutunu karşılaştırır. ~ than
I can't carry four bags up the steps by myself. ~ [I’ll take]|two|of|them|so|you|can|hold|the|rail ~ So, iki poşeti almanın nedenini belirtir.
I’m going to the market. Is there anything you need? ~ [Could you]|get|some|bread|unless|we|already|have|enough? ~ Unless, ekmek almamayı gerektirecek koşulu belirtir. ~ has
I'm bringing coffee for the people who helped us move. ~ [Make sure]|there|are|enough|cups|for|everyone|to|have|one ~ Enough cups for everyone to have one, herkesin bir bardak alabilmesini anlatır. ~ has
`,
`
The delivery driver didn't ring the bell. ~ [Maybe]|he|left|the package|where|we|usually|put|our|shoes ~ Where we usually put our shoes, paketin bırakılmış olabileceği yeri belirtir. ~ puts
Why is there a blanket on the floor? ~ [I put it there]|to|keep|the dog|from|sleeping|on|the|clean rug ~ Keep the dog from sleeping, köpeğin orada uyumasını önlemeyi anlatır. ~ sleep
There's an empty chair next to me if you need one. ~ [Thanks.]|Would|you|mind|moving|your|bag|off|it? ~ Would you mind moving, çantanın kaldırılmasını kibarca ister. ~ to move
I thought you were keeping your old number. ~ [I did,]|but|there|was|no|way|to|save|my|old messages ~ No way to save, mesajları kaydetmenin mümkün olmadığını belirtir.
The toast is burnt on one side and cold on the other. ~ [It might]|be|easier|to|make|another|slice|from|scratch ~ From scratch, işe en baştan başlamayı ifade eder. ~ making
I'm waiting on the corner, but I can't see you. ~ [Are you]|standing|near|the|shop|where|we|bought|those flowers? ~ Where we bought those flowers, dükkânın hangisi olduğunu belirtir. ~ did buy
We'll be late if we keep waiting for a taxi. ~ [Why don’t we]|walk|to|the main|road|and|catch|a bus|from there? ~ And, yürümekle otobüse binmeyi tek öneride birleştirir. ~ catching
I have to be home by six. Don't wait for me if I'm late. ~ [We’ll start]|without|you|if|you|haven’t|arrived|by|then ~ If you haven’t arrived, beklememenin koşulunu belirtir. ~ arriving
The new light is much brighter than the old one. ~ [Could we]|use|a|dimmer|bulb|to|make|it|less|bright? ~ Make it less bright, ışığın parlaklığını azaltmayı anlatır.
I found one of your earbuds under the couch. ~ [That’s where]|I|must|have|dropped|it|while|putting|my shoes on ~ Must have dropped, geçmişe ilişkin güçlü bir çıkarımdır. ~ drop
`,
`
I missed the first half of the movie. ~ You|can|watch|the recording|after|everyone|else|has|gone|home ~ After everyone else has gone home, izlemek için uygun zamanı belirtir. ~ have
I can't reach the cups on that high shelf. ~ [There’s]|a|small|stool|behind|the door|you|can|stand|on ~ You can stand on, taburenin ne işe yaradığını açıklayan ilgi cümlesidir. ~ standing
Do you want me to hold on to your seat? ~ [Yes, please.]|I|should|be|back|with|the drinks|in|a minute ~ Should be back, kısa sürede dönme beklentisini bildirir. ~ returning
I thought you were going to wear the black jacket. ~ [This one]|is|much|warmer|without|being|any|heavier ~ Without being any heavier, daha sıcak ceketin ağırlık artırmadığını anlatır. ~ were
The music is about to start. Where's your sister? ~ [She said]|she|would|come|straight|here|from|the store ~ She would come, daha önce söylenen planı aktarır. ~ coming
We don't have a big enough pan for all these potatoes. ~ [What if we]|cook|half|of|them|now|and|save|the rest? ~ What if, uygulanabilir bir seçenek sunar. And, iki adımı bağlar. ~ saved
I think I forgot to lock the window. ~ [Do you want]|me|to|go|back|and|check|it|for you? ~ Want me to go, kontrolü kimin yapacağını belirtir. ~ going
I wasn't expecting this much traffic at noon. ~ [Neither was I.]|We|should|have|left|a little|earlier|than|we did ~ Neither was I, aynı olumsuz beklentiyi paylaşır. Should have left, geçmişte yapılması daha iyi olacak işi belirtir. ~ leave
I'd like to borrow your camera, but I've never used one like it. ~ [I can]|show|you|which|button|turns|the|flash|on ~ Which button yan sorunun öznesidir. Turns the flash on, flaşı açmak demektir. ~ does ~ 0,1,2,3,4,7,5,6
I have a long wait between the two trains. ~ [You might as well]|get|something|to eat|while|you|are|at|the station ~ Might as well, beklerken yapmaya değer bir şeyi önerir.
`,
];

export function everydaySentenceSet(block,number){

 const id='writing-sentence-balanced-'+String(number).padStart(3,'0');
 return {
  id,title:'Gündelik Cümleler '+String(number).padStart(3,'0'),topic:'Gündelik konuşmalar',
  taskId:'writing.sentence',status:'published',contentVersion:1,seconds:360,timerSeconds:360,
  mixedStructure:true,practiceLevel:'Orta',originalBatch:'2026-11-19-everyday',
  difficultyNote:'Kısa gündelik konuşmalarla sıralama çalışması. ETS zorluk ölçümü değildir.',
  review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-19',method:'Özgün yazım ve editoryal cevap anahtarı incelemesi.'},
  items:block.trim().split('\n').map((line,i)=>({...everydayItem(line),id:id+'-q'+String(i+1).padStart(2,'0'),contentVersion:1})),
 };
}

export const everydaySentenceSets=sets.map((block,index)=>everydaySentenceSet(block,57+index));
