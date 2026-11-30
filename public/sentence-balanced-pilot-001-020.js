import {q} from './sentence-authoring.js';

// Twenty individually authored exchanges, reviewed against the 3 November scope.
// This helper assigns identifiers only; it does not generate sentences or grammar.
const pilot=(number,title,items)=>({
 id:'writing-sentence-balanced-'+String(number).padStart(3,'0'),
 title,topic:title,taskId:'writing.sentence',contentVersion:1,status:'published',
 seconds:360,timerSeconds:360,mixedStructure:true,balancedPilot:true,
 difficultyNote:'Dengeli pilot çalışma; ETS güçlük veya puan eşitlemesi değildir.',
 sourceUrls:['https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf','https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-2.pdf'],
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-04',method:'Model destekli editoryal inceleme; ETS veya insan uzman onayı değildir.'},
 items:items.map((item,i)=>({...item,id:'writing-sentence-balanced-'+String(number).padStart(3,'0')+'-q'+String(i+1).padStart(2,'0'),contentVersion:1}))
});

export const balancedSentencePilot=[
 pilot(1,'Balanced Pilot 01 · Everyday Questions',[
  q('The workshop room has changed again.','Do|you|know|where|we|are meeting','Dolaylı soru','Do you know ana sorudur. Where sonrasında we are meeting düz özne–fiil sırası kullanılır.',{suffix:'?'}),
  q('Can I buy one of these books?','The|books|on this shelf|are|not|for sale','Olumsuz be cümlesi','Books çoğuldur; are not kullanılır. On this shelf, hangi kitaplardan söz edildiğini belirtir.'),
  q('Someone else needs the calculator you borrowed.','returned|the calculator|to|the front|desk','Present perfect sorusu','Have you returned soru yapısında returned üçüncü hâldir. To the front desk, geri verilen yeri belirtir.',{prefix:'Have you',suffix:'?',extra:'return'}),
  q('Who received the package for us?','The|person|who|signed for it|works|upstairs','Özne ilgi cümlesi','Bu bağlam iki sıraya da izin verir: The person who signed for it works upstairs ve The person who works upstairs signed for it. İlkinde who signed for it, ikincisinde who works upstairs person ismini niteler. It, önceki sorudaki package yerine geçer. Her iki cevap da doğrudur.',{alts:[[0,1,2,4,5,3]]}),
  q('Could you print my tickets for me?','I|do|not|have|a printer|at home','Olumsuz geniş zaman','I do not have sırası kullanılır. Do yardımcı fiilinden sonra have yalın kalır.'),
  q('I need a bus ticket to the airport.','How|much|does|a single|ticket|cost','Miktar sorusu','How much fiyatı sorar. Tekil ticket ile does kullanılır; cost yalın kalır.',{suffix:'?'}),
  q('Why are you asking about the Wi-Fi?','whether|guests|can|use|this|network','Whether ile dolaylı soru','Whether sonrası guests can use düz sırasıdır. Can guests use sırası bu yan cümlede kullanılmaz.',{prefix:'I want to know'}),
  q('My phone battery is almost empty.','the charger|that|I|keep|in|my bag','Nesne ilgi cümlesi','That I keep in my bag, charger ismini niteler. Sabit You can borrow başlangıcından sonra nesne öbeği gelir.',{prefix:'You can borrow'}),
  q('What did the teacher ask you?','why|I|had|missed|the morning|class','Aktarılan soru','She asked ardından why I had missed düz sırası kullanılır. Had missed daha önceki devamsızlığı aktarır.',{prefix:'She asked'}),
  q('More people have signed up for the meeting.','Could|you|check|there|are|enough chairs','Soru içinde if cümlesi','Could you check ana sorudur. Sabit if sonrasında there are enough chairs düz sırası gelir.',{suffix:'?',layout:[0,1,2,'if',3,4,5]})
 ]),
 pilot(2,'Balanced Pilot 02 · Plans and Messages',[
  q('Should I buy special shoes for the class?','do|not|need|special|shoes','Olumsuz geniş zaman','Sabit We öznesinden sonra do not need gelir. Need yalın fiildir; special shoes nesnedir.',{prefix:'We'}),
  q('I cannot make our appointment on Tuesday.','Which|day|would|work|better|for you','Özne sorusu','Which day bu sorunun öznesidir; would work sırası korunur. Ek bir do yardımcı fiili gerekmez.',{suffix:'?'}),
  q('The new cafe still has paper over its windows.','when|the new|cafe|will|open','Dolaylı when sorusu','I wonder sonrasında when the new cafe will open düz sırası kullanılır.',{prefix:'I wonder'}),
  q('Is there anyone here I can ask about the event?','The student|who|organized|the event|is|here','Özne ilgi cümlesi','Who organized the event, student ismini niteler. Ana yüklem tekil student ile is olur.'),
  q('The landlord gave me this unusual key.','Can|you|show|how|to use|this key','How ve mastar','Can you show me ana ricadır. How to use this key, nasıl kullanılacağını belirtir; me sabit verilmiştir.',{suffix:'?',layout:[0,1,2,'me',3,4,5]}),
  q('Why do we have to use the stairs?','is|being|repaired|this|week','Süregelen edilgen','The lift is being repaired devam eden edilgen eylemdir. Being sonrasında repaired gerekir; repair bu yere uymaz.',{prefix:'The lift',extra:'repair'}),
  q('The shop emailed me a digital receipt.','do|not|have|to|print|the receipt','Have to ile olumsuzluk','You do not have to print, yazdırmanın zorunlu olmadığını belirtir. Have to bütünü korunur.',{prefix:'You'}),
  q('What did your brother ask about the picture?','where|I|had|taken|that|photo','Aktarılan where sorusu','He wanted to know sonrasında where I had taken düz sırası gelir. Taken, take fiilinin üçüncü hâlidir.',{prefix:'He wanted to know'}),
  q('There are two trains we could catch.','Have|you|decided|which|train|to take','Perfect soru ve wh-mastar','İki sıra da doğrudur: Have you decided which train to take? hangi trene binileceğine karar verilip verilmediğini; Which train have you decided to take? hangi trenin seçildiğini sorar. İkisi de bağlama uyar. İlkinde which train to take wh-mastar öbeğidir; ikincisinde which train başa alınır ve have you decided soru sırası korunur. Taking kullanılmaz.',{suffix:'?',extra:'taking',alts:[[3,4,0,1,2,5]]}),
  q('Do you still need to send me the address?','already|sent|you|the|address','Already konumu','Already, have ile sent arasında ya da cümlenin sonunda kullanılabilir. Her iki doğal sıra da kabul edilir.',{prefix:'I have',alts:[[1,2,3,4,0]]})
 ])
];
