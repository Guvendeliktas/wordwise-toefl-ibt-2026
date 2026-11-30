// Original authored Reading forms; no source questions reproduced.
export const readingFormsC=[
 {
  "number": 11,
  "topic": "Networks, machines, and everyday choices",
  "words": [
   {
    "title": "The Printed Circuit",
    "topic": "Technology",
    "level": "Orta",
    "intro": "Electronic components need reliable connections to work together.",
    "body": "Thin copper paths carry signals between different components without using separate wires for every connection. These paths remain attached to an insulating board that supports the whole assembly. Designers arrange them carefully because crossing paths must not create unintended contacts. Several layers can fit inside one board, allowing complex devices to occupy relatively little space. A damaged path may interrupt an entire circuit even when every visible component still appears normal.",
    "notes": [
     "Copper: yolların yapıldığı metal; thin ile nitelenir.",
     "Carry: çoğul paths öznesinin fiili.",
     "Between: farklı bileşenler arasındaki ilişki.",
     "Components: different sonrasında çoğul ad.",
     "Using: without edatından sonra -ing.",
     "Wires: separate ile nitelenen çoğul ad.",
     "Every: tekil connection önündeki belirleyici.",
     "These: daha önceki paths sözcüğüne gönderme.",
     "Remain: paths öznesi için yalın fiil.",
     "To: attached to kalıbının edatı."
    ]
   },
   {
    "title": "Paper Folding",
    "topic": "Design",
    "level": "Orta",
    "intro": "Folding can make a flat sheet surprisingly strong.",
    "body": "Repeated folds increase stiffness by changing how forces move through the material during loading. Flat paper bends easily, but ridges distribute weight along several surfaces instead of concentrating it within one thin layer. Engineers use related principles when shaping cardboard packages and lightweight panels. The result depends on the direction of the folds as well as their depth. A structure that supports weight from above may still collapse when pushed sideways.",
    "notes": [
     "Folds: repeated ile nitelenen çoğul isim.",
     "Stiffness: increase fiilinin nesnesi.",
     "Changing: by sonrasında süreç bildiren -ing.",
     "Forces: how yan cümlesinin öznesi.",
     "Through: kuvvetlerin malzeme içinden geçişi.",
     "Material: the ile belirli isim.",
     "Loading: during sonrasındaki süreç adı.",
     "Paper: flat ile nitelenen özne.",
     "Easily: bends fiilini niteleyen zarf.",
     "Ridges: but sonrasındaki yeni özne."
    ]
   },
   {
    "title": "Repair Manuals",
    "topic": "Communication",
    "level": "Orta",
    "intro": "A useful repair manual separates diagnosis from replacement.",
    "body": "Readers first identify symptoms before they choose which parts require attention during the repair process. Clear diagrams show where components sit, while numbered instructions explain the order of work. Without this distinction, someone may replace an expensive part that was functioning correctly. Manuals also identify steps requiring specialist equipment. Such warnings help readers recognize the limits of a simple repair rather than suggesting that every problem can be solved with ordinary household tools.",
    "notes": [
     "First: işlem sırasını bildiren zarf.",
     "Symptoms: identify fiilinin nesnesi.",
     "They: readers sözcüğüne gönderme yapan özne.",
     "Which: dolaylı soru içinde seçim sözcüğü.",
     "Require: çoğul parts öznesinin fiili.",
     "During: zaman aralığını başlatan edat.",
     "Repair: process adını niteleyen isim.",
     "Clear: diagrams önündeki sıfat.",
     "Show: çoğul diagrams ile uyumlu fiil.",
     "Components: where yan cümlesinin öznesi."
    ]
   }
  ],
  "daily": [
   {
    "title": "Appointment Check-in",
    "topic": "Services",
    "format": "Appointment message",
    "level": "Orta",
    "text": "Harbor Clinic — Appointment reminder\nYour registration meeting is Thursday at 10:20. Please arrive ten minutes earlier to verify your address. The appointment is for registration only; a separate booking is required for a consultation. If your address has not changed, you must still check in at the reception desk.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "When should the recipient arrive?",
      "options": [
       "At 10:10",
       "At 10:20",
       "At 10:30",
       "At 9:20"
      ],
      "answer": 0,
      "evidence": "Please arrive ten minutes earlier",
      "reasons": [
       "10.20 randevusundan on dakika önce 10.10 olur.",
       "Bu randevu saatidir; erken geliş isteniyor.",
       "Bu on dakika sonradır.",
       "Bir saat önce gelmesi istenmiyor."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What should someone wanting a consultation do?",
      "options": [
       "Arrange another appointment",
       "Ask for one automatically at check-in",
       "Skip the registration meeting",
       "Submit only an address change"
      ],
      "answer": 0,
      "evidence": "a separate booking is required for a consultation",
      "reasons": [
       "Danışma için ayrı rezervasyon gereklidir.",
       "Otomatik danışma verilmez.",
       "Kayıt görüşmesinin atlanması söylenmiyor.",
       "Adres işlemi danışma rezervasyonu değildir."
      ]
     }
    ]
   },
   {
    "title": "Saturday Repair Table",
    "topic": "Community",
    "format": "Volunteer email",
    "level": "Orta",
    "text": "To: Repair volunteers\nWe have enough people to assess bicycles this Saturday, but nobody has signed up to record the repairs. That role requires no mechanical experience. Please keep the original description of each problem even if the mechanic later finds a different cause. We want to learn which symptoms bring people to the event, not simply which parts are replaced. Reply by Wednesday if you can take notes for either the morning or afternoon shift.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "What is the writer asking volunteers to do?",
      "options": [
       "Fill an unassigned recordkeeping role",
       "Bring replacement bicycle parts",
       "Recruit more mechanics",
       "Describe repairs to event visitors"
      ],
      "answer": 0,
      "evidence": "nobody has signed up to record the repairs",
      "reasons": [
       "Eksik görev tamir kayıtlarını tutmaktır.",
       "Parça getirilmesi istenmiyor.",
       "Değerlendirme yapacak kişi sayısı yeterli.",
       "Ziyaretçilere açıklama görevi anlatılmıyor."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Who could take the requested role?",
      "options": [
       "A person without repair experience",
       "Only a trained bicycle mechanic",
       "Only someone available all day",
       "A person who brings a damaged bicycle"
      ],
      "answer": 0,
      "evidence": "That role requires no mechanical experience.",
      "reasons": [
       "Mekanik deneyim gerekmiyor.",
       "Mekanik eğitim şartı özellikle yok.",
       "İki vardiyadan biri yeterli.",
       "Bisiklet getirme şartı yok."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why preserve the first description of a problem?",
      "options": [
       "It reveals what prompted the owner to seek help",
       "It determines the price of replacement parts",
       "It prevents mechanics from changing diagnoses",
       "It proves that the owner identified the cause correctly"
      ],
      "answer": 0,
      "evidence": "which symptoms bring people to the event",
      "reasons": [
       "Başvuruya yol açan belirtiler araştırılıyor.",
       "Fiyat belirleme amacı verilmemiş.",
       "Tanı değişebilir; ilk kayıt yine korunur.",
       "İlk açıklamanın doğru neden olması gerekmiyor."
      ]
     }
    ]
   },
   {
    "title": "Studio Lamp Return",
    "topic": "Shopping",
    "format": "Receipt policy",
    "level": "Başlangıç",
    "text": "ORCHARD HOME — Return summary\nDesk lamp: $34\nRefund requested: $34\nRefund issued to original card: $29\nReason for difference: the $5 express-delivery charge is not refundable. A paper receipt is sufficient for a return; original packaging is preferred but not required.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Why did the buyer receive less than the requested amount?",
      "options": [
       "The delivery charge was retained",
       "The lamp was damaged",
       "The original box was missing",
       "The buyer used a different card"
      ],
      "answer": 0,
      "evidence": "the $5 express-delivery charge is not refundable",
      "reasons": [
       "Fark iade edilmeyen beş dolarlık kargo ücretidir.",
       "Hasar kesintisi yok.",
       "Kutu şart değildir.",
       "İade özgün karta yapılmış."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What does the policy imply about returning a lamp without its box?",
      "options": [
       "The return can still be accepted with a paper receipt",
       "The buyer must accept store credit instead of a card refund",
       "The return is allowed only if the lamp has never been used",
       "The retained delivery charge becomes a packaging penalty"
      ],
      "answer": 0,
      "evidence": "original packaging is preferred but not required.",
      "reasons": [
       "Kutu zorunlu değil ve kağıt fiş yeterli.",
       "Mağaza kredisi sınırlaması verilmez.",
       "Kullanılmama şartı belirtilmez.",
       "Beş dolar kargo ücretidir; kutu cezası değildir."
      ]
     }
    ]
   },
   {
    "title": "Laundry-room Messages",
    "topic": "Housing",
    "format": "Text chain",
    "level": "Orta",
    "text": "Maya: The washer finished, but I cannot get downstairs before 7. Could you move my clothes?\nLeo: Sure. Into a dryer?\nMaya: No, the green basket, please. Some things cannot take heat.\nLeo: Done. There is a note saying the room closes at 8 tonight.\nMaya: Thanks. I will collect everything at 7:15. That gives me time to hang it in my apartment.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Where does Maya want her clothes placed?",
      "options": [
       "In the green basket",
       "In a heated dryer",
       "On the laundry-room floor",
       "Inside her apartment"
      ],
      "answer": 0,
      "evidence": "the green basket, please",
      "reasons": [
       "Yeşil sepet açıkça belirtilmiş.",
       "Kurutucu özellikle reddediliyor.",
       "Yere bırakma talebi yok.",
       "Leo’dan daireye taşıması istenmiyor."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why does Maya reject Leo’s suggestion?",
      "options": [
       "Heat could harm some of the clothes",
       "The dryers stop working at 7",
       "Leo needs the only empty dryer",
       "Her basket is already downstairs"
      ],
      "answer": 0,
      "evidence": "Some things cannot take heat.",
      "reasons": [
       "Bazı kıyafetler ısıya uygun değil.",
       "Kurutucu kapanış saati belirtilmiyor.",
       "Leo’nun kurutucu ihtiyacı yok.",
       "Sepetin yeri reddetme nedeni değil."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "What does Leo accomplish by mentioning the note?",
      "options": [
       "He alerts Maya to an earlier collection deadline",
       "He asks Maya to repair a washer",
       "He tells Maya that the room is already locked",
       "He recommends drying everything upstairs"
      ],
      "answer": 0,
      "evidence": "the room closes at 8 tonight",
      "reasons": [
       "Kapanış bilgisi çamaşırı zamanında alma gereğini bildirir.",
       "Tamir talebi yok.",
       "Oda henüz kapanmış değil.",
       "Yukarıda kurutma Maya’nın kendi planıdır."
      ]
     }
    ]
   }
  ],
  "academic": [
   {
    "title": "Packets Instead of Reserved Lines",
    "topic": "Technology",
    "format": "Academic passage",
    "level": "Orta",
    "text": "A telephone system traditionally reserved a continuous connection for a conversation. That arrangement suited speech, because both participants might need the connection at any moment. Early computer communication posed a different problem. A machine could transmit a brief burst of data and then remain silent while processing the reply. Keeping a connection reserved during that silence wasted capacity that another machine could have used.\n\nPacket switching addressed this mismatch by dividing a message into small units. Each packet carries information about its destination, so packets from different messages can share the same network links. At the receiving end, the units are assembled into the original message. They do not necessarily arrive in the order in which they were sent.\n\nSharing does introduce complications. When many packets reach a link together, some must wait, producing variable delays. Applications therefore need different ways of handling late data. A file transfer can wait for a missing portion, whereas a live conversation may be disrupted by a long pause. Packet switching did not eliminate limited capacity; it changed how that capacity could be shared among users whose demands were irregular.",
    "questions": [
     {
      "skill": "relation",
      "prompt": "How does the first paragraph prepare for the explanation of packet switching?",
      "options": [
       "It identifies capacity left idle during pauses in computer activity",
       "It identifies delay caused by assembling packets at their destination",
       "It explains why speech arrives in bursts separated by processing pauses",
       "It argues that sharing links wastes capacity during active transmission"
      ],
      "answer": 0,
      "evidence": "Keeping a connection reserved during that silence wasted capacity",
      "reasons": [
       "Sessiz işleme aralıklarında ayrılmış kapasite boşa gider.",
       "Bu aşamada paketlerin alıcıda birleştirilmesi ele alınmıyor.",
       "Aralıklı örnek bilgisayar içindir; konuşma sürekli erişime uygun.",
       "Boşa giden, paylaşım değil sessizlikte ayrılmış bağlantıdır."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What allows packets from different messages to use the same links?",
      "options": [
       "Each packet includes its destination",
       "Each link is reserved until the whole message arrives",
       "Each sender waits until all other messages end",
       "Each message remains one indivisible unit"
      ],
      "answer": 0,
      "evidence": "Each packet carries information about its destination",
      "reasons": [
       "Hedef bilgisi paketlerin ortak hatta yönlendirilmesini sağlar.",
       "Tam mesaja ayrılmış hat eski modele benzer.",
       "Bir kullanıcı tüm diğerlerini beklemez; bağlantılar paylaşılır.",
       "Mesaj küçük birimlere bölünür."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "In the final sentence, “irregular” most nearly means",
      "options": [
       "uneven over time",
       "difficult to predict in meaning",
       "inconsistent in their destination",
       "unreliable in their processing"
      ],
      "answer": 0,
      "evidence": "users whose demands were irregular",
      "reasons": [
       "Kullanıcıların kapasite talebi zaman içinde düzensizdir.",
       "Mesaj anlamının tahmini tartışılmıyor.",
       "Hedef adresinin değişkenliği değil talep niteleniyor.",
       "İşlemenin güvenilirliği ölçülmüyor."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why can a file transfer tolerate a missing packet better than a live conversation?",
      "options": [
       "A file can remain useful after waiting for missing data",
       "A file uses links reserved against delays from other users",
       "A file keeps its packets in order throughout transmission",
       "A file needs less destination information than live speech"
      ],
      "answer": 0,
      "evidence": "A file transfer can wait for a missing portion",
      "reasons": [
       "Dosyanın tamamlanması bekleyebilir; konuşmada uzun duraklama bozucudur.",
       "Dosya için ayrılmış hat kuralı yok.",
       "Sıra dışı geliş tüm paketler için mümkündür.",
       "Hedef bilgisi farkı verilmiyor."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "Which statement captures the passage’s central explanation?",
      "options": [
       "Packet sharing uses capacity flexibly but can produce delays",
       "Packet sharing solves congestion by reserving separate user links",
       "Packet sharing guarantees that every unit arrives in sequence",
       "Packet sharing makes live speech easier to delay than file transfers"
      ],
      "answer": 0,
      "evidence": "it changed how that capacity could be shared",
      "reasons": [
       "Paylaşım yararı ile gecikme bedeli birlikte anlatılır.",
       "Ayrılmış hat yeni çözüm değil eski yaklaşımdır.",
       "Geliş sırası korunmak zorunda değil.",
       "Canlı konuşma gecikmeye daha duyarlıdır."
      ]
     }
    ],
    "structure": "problem-solution with tradeoff"
   },
   {
    "title": "Keeping a Clock Moving Slowly",
    "topic": "Technology",
    "format": "Academic passage",
    "level": "Orta",
    "text": "A weight suspended from a clock can store enough energy to move its hands, but the weight naturally falls too quickly to measure hours. An early clockmaker therefore faced two separate tasks: supplying motion and regulating it. The device that releases the stored energy in controlled steps is called an escapement. Without such a mechanism, a source of power alone does not make a useful clock.\n\nAn escapement repeatedly stops and releases a toothed wheel. Its action is coordinated with an oscillator, such as a swinging pendulum. Each swing permits a small advance, turning a continuous pull into a sequence of limited movements. Gears then translate those movements into the much slower rotation of the hands.\n\nThe arrangement is not simply a matter of stopping the wheel as firmly as possible. The oscillator loses energy through friction and must receive small impulses to keep moving. If the escapement supplies these impulses unevenly, it can disturb the very motion that regulates the clock. Clockmaking consequently involves a balance: the power source must sustain the oscillator without excessively interfering with its rhythm. Improvements in timekeeping often concerned this interaction rather than the appearance of the dial.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "Why does the author distinguish supplying motion from regulating it?",
      "options": [
       "To show why power alone cannot produce measured motion",
       "To show why regulating a clock removes its need for power",
       "To explain why faster falling weights measure longer periods",
       "To show why the hands should turn as quickly as the weight falls"
      ],
      "answer": 0,
      "evidence": "a source of power alone does not make a useful clock",
      "reasons": [
       "Enerjinin kontrollü aralıklarla verilmesi gerekir.",
       "Düzenleme enerji gereksinimini kaldırmaz.",
       "Hızlı düşüş ölçüm sorunudur, çözüm değil.",
       "İbreler çok daha yavaş dönecek şekilde aktarım yapılır."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What do the gears do in the described mechanism?",
      "options": [
       "Turn small advances into slower hand movement",
       "Provide the impulses that replace every loss to friction",
       "Make the oscillator follow the unrestricted fall of the weight",
       "Release the wheel continuously rather than in small steps"
      ],
      "answer": 0,
      "evidence": "Gears then translate those movements into the much slower rotation of the hands.",
      "reasons": [
       "Dişliler küçük hareketleri yavaş ibre dönüşüne aktarır.",
       "İtişi sağlayan eşapmanın göreviyle karıştırılıyor.",
       "Ağırlığın kontrolsüz düşüşünü izletmek amaç değil.",
       "Kesintisiz salım eşapmanın sınırlı adımlarına aykırı."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "The word “impulses” refers to",
      "options": [
       "brief pushes that sustain motion",
       "regular pauses that stop every movement",
       "slow rotations of the clock hands",
       "changes in the weight’s stored energy capacity"
      ],
      "answer": 0,
      "evidence": "receive small impulses to keep moving",
      "reasons": [
       "Salınıma enerji veren kısa itişlerdir.",
       "Yalnız durdurma değil enerji ekleme anlatılır.",
       "İbre dönüşü itişin kendisi değildir.",
       "Depolama kapasitesindeki değişiklik değil kısa aktarım."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What could happen if an escapement supplied energy very unevenly?",
      "options": [
       "The oscillator could lose its regular rhythm",
       "The oscillator could stop needing energy from the weight",
       "The gears could replace the oscillator’s regulating role",
       "The wheel could release energy without affecting timekeeping"
      ],
      "answer": 0,
      "evidence": "it can disturb the very motion that regulates the clock",
      "reasons": [
       "Düzensiz itişler düzenleyici hareketi bozar.",
       "Sürtünme kaybı nedeniyle enerji gereksinimi sürer.",
       "Dişliler aktarır; düzenleyici rolü devraldığı söylenmez.",
       "Salım biçimi zaman tutmayı etkileyebilir."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "The passage mainly explains which challenge?",
      "options": [
       "Sustaining motion without disrupting its regularity",
       "Preventing the wheel from receiving any stored energy",
       "Allowing the weight to fall without repeated interruption",
       "Using the dial to regulate the oscillator’s impulses"
      ],
      "answer": 0,
      "evidence": "sustain the oscillator without excessively interfering with its rhythm",
      "reasons": [
       "Güç sağlama ve ritmi koruma dengesi esastır.",
       "Enerji tamamen kesilirse hareket sürdürülemez.",
       "Kesintili kontrollü salım gereklidir.",
       "Düzenleme kadran görünüşünden gelmez."
      ]
     }
    ],
    "structure": "mechanism and balancing constraints"
   },
   {
    "title": "Useful Redundancy",
    "topic": "Information",
    "format": "Academic passage",
    "level": "İleri",
    "text": "Sending information through an unreliable channel presents an unusual problem: the receiver must recognize an error without seeing the original message. Merely asking whether a message looks reasonable is insufficient. A damaged number may still resemble a perfectly acceptable number, especially when the receiver has no knowledge of what the sender intended.\n\nError-detecting codes address this problem by adding information according to agreed rules. Consider a simplified system that appends a digit calculated from the other digits in a message. The receiver repeats the calculation and checks whether the appended digit agrees. A disagreement reveals that something changed during transmission. This extra digit is redundant in the sense that it can be calculated from the message, yet that redundancy has a practical purpose.\n\nDetecting an error and correcting it are different achievements. A simple check may reveal a problem without identifying its location. More elaborate codes add enough structured information to distinguish among several possible errors. They require additional storage or transmission capacity, so designers choose a code according to the likely damage and the cost of sending more data. Redundancy is therefore neither automatically wasteful nor automatically beneficial; its value depends on what it allows the receiver to infer.",
    "questions": [
     {
      "skill": "inference",
      "prompt": "Why is a message that “looks reasonable” not necessarily reliable?",
      "options": [
       "A changed value can still appear valid",
       "An added checking digit guarantees that the original value is reasonable",
       "A receiver can compare every value with the sender’s original copy",
       "A damaged value necessarily loses its numerical form"
      ],
      "answer": 0,
      "evidence": "A damaged number may still resemble a perfectly acceptable number",
      "reasons": [
       "Değişmiş sayı da makul görünebilir.",
       "Kontrol rakamının amacı anlam değerlendirmesi değildir.",
       "Alıcı özgün mesajı görmez.",
       "Hata tanınır sayı biçimini koruyabilir."
      ]
     },
     {
      "skill": "detail",
      "prompt": "In the simplified system, what signals a transmission problem?",
      "options": [
       "The calculation and the added digit disagree",
       "The calculation reproduces the added digit exactly",
       "The added digit can be calculated from the original message",
       "The message has more digits than its basic content requires"
      ],
      "answer": 0,
      "evidence": "A disagreement reveals that something changed",
      "reasons": [
       "Uyumsuzluk değişiklik işaretidir.",
       "Uyum bu kontrolün hata sinyali değildir.",
       "Hesaplanabilirlik normal kod özelliğidir.",
       "Fazladan rakam zaten bilinçli eklenir."
      ]
     },
     {
      "skill": "relation",
      "prompt": "How does the last paragraph qualify the method described earlier?",
      "options": [
       "It separates detecting an error from locating it",
       "It argues that the first method identifies every damaged digit",
       "It treats detecting and correcting errors as equally demanding",
       "It makes message plausibility the basis of more elaborate codes"
      ],
      "answer": 0,
      "evidence": "Detecting an error and correcting it are different achievements.",
      "reasons": [
       "Hata olduğunu bilmek yerini bulmakla aynı başarı değildir.",
       "Basit kontrol yeri göstermeyebilir.",
       "Daha ayrıntılı kodlar daha fazla bilgi ve kaynak gerektirir.",
       "Gelişmiş kodlar da anlam tahmininden ziyade yapısal bilgi kullanır."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "Here, “appends” is closest in meaning to",
      "options": [
       "adds to the end",
       "compares with the original",
       "replaces with a corrected value",
       "calculates from the received version"
      ],
      "answer": 0,
      "evidence": "appends a digit calculated from the other digits",
      "reasons": [
       "Appends eklemek demektir.",
       "Karşılaştırma başka adımdır.",
       "Yerine düzeltme koymak değil.",
       "Alıcının hesabı değil göndericinin eklemesidir."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "Which conclusion is best supported by the passage?",
      "options": [
       "Structured extra data can support error detection and correction",
       "Reducing redundant data necessarily improves an unreliable channel",
       "A check that detects damage also identifies which digit changed",
       "The most elaborate code is preferable regardless of added cost"
      ],
      "answer": 0,
      "evidence": "its value depends on what it allows the receiver to infer",
      "reasons": [
       "Ek yapı farklı hata yetenekleri sağlar.",
       "Fazlalığı kaldırmak kontrol bilgisini de kaybettirebilir.",
       "Tespit düzeltme yeri bilgisini zorunlu olarak vermez.",
       "Kod seçimi maliyet ve beklenen hasara bağlıdır."
      ]
     }
    ],
    "structure": "concept distinction and conditional evaluation"
   }
  ]
 },
 {
  "number": 12,
  "topic": "Artistic choices and cultural practices",
  "words": [
   {
    "title": "Stage Curtains",
    "topic": "Theater",
    "level": "Orta",
    "intro": "A theater curtain does more than hide performers before a show.",
    "body": "Heavy fabric absorbs sound while its folds prevent light from revealing activity behind the stage. During performances, curtains can divide spaces or suggest changes in location without requiring large pieces of scenery. Their movement must be coordinated with the action because an early opening can reveal preparations. Although audiences often overlook this equipment, a damaged mechanism can interrupt the entire performance. Regular checks therefore include both the material and the system that moves it.",
    "notes": [
     "Fabric: heavy ile nitelenen malzeme.",
     "Sound: absorbs fiilinin nesnesi.",
     "Its: perdenin folds özelliğine gönderme.",
     "Prevent: çoğul folds öznesinin fiili.",
     "From: prevent from doing kalıbı.",
     "Activity: revealing fiilinin nesnesi.",
     "The: belirli stage adını tanıtır.",
     "During: zaman aralığı belirten edat.",
     "Curtains: can öncesindeki çoğul özne.",
     "Divide: can sonrasında yalın fiil."
    ]
   },
   {
    "title": "Pigment and Binder",
    "topic": "Art materials",
    "level": "Orta",
    "intro": "Paint combines colored particles with a substance that holds them together.",
    "body": "Dry pigments supply color but cannot usually remain attached without some form of binding material. Artists mix these particles with oil, water based glue, or other substances depending on the intended surface. The binder affects drying time and the appearance of the finished layer. Two paints containing the same pigment may therefore behave differently. Choosing paint involves more than selecting a shade; it also means considering how the mixture will interact with its support.",
    "notes": [
     "Pigments: dry ile nitelenen çoğul özne.",
     "Color: supply fiilinin nesnesi.",
     "Cannot: olumsuz yeterlilik yardımcısı.",
     "Remain: usually sonrasındaki yalın fiil.",
     "Without: bağlayıcı olmamasını belirten edat.",
     "Form: some form of kalıbındaki isim.",
     "Binding: material adını niteleyen öğe.",
     "Artists: yeni cümlenin çoğul öznesi.",
     "These: önceki pigment parçacıklarına gönderme.",
     "With: mix with kalıbının edatı."
    ]
   },
   {
    "title": "A Museum Audio Guide",
    "topic": "Museums",
    "level": "Orta",
    "intro": "Visitors do not always follow the same route through an exhibition.",
    "body": "Short recordings allow people to choose which objects deserve more attention during their museum visit. Each track provides enough context to make sense independently, rather than assuming that every visitor heard the previous one. Writers must avoid long references to objects located in another room. A guide can still connect related themes, but those connections should invite further exploration instead of making a particular route compulsory. This flexibility supports visitors with different interests and limited time.",
    "notes": [
     "Recordings: short ile nitelenen özne.",
     "People: allow fiilinin nesnesi.",
     "Choose: to sonrasında yalın fiil.",
     "Objects: which ile seçilen çoğul ad.",
     "More: attention miktarını artıran belirleyici.",
     "During: ziyaret süresini tanıtan edat.",
     "Museum: visit adını niteleyen isim.",
     "Each: tekil track önünde belirleyici.",
     "Provides: tekil track ile uyumlu fiil.",
     "Context: enough ile nitelenen isim."
    ]
   }
  ],
  "daily": [
   {
    "title": "Community Concert Menu",
    "topic": "Events",
    "format": "Menu and notice",
    "level": "Başlangıç",
    "text": "Riverside Concert — Supper menu\nVegetable pie $8; lentil soup $5; bread $2. Soup contains no dairy ingredients. Pie contains cheese. Orders placed before 5 p.m. can be collected at the garden entrance from 5:30. After 5, buy remaining portions at the courtyard counter. Concert tickets do not include food.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Which listed main dish is described as dairy-free?",
      "options": [
       "The lentil soup",
       "The vegetable pie",
       "Both the soup and pie",
       "Neither the soup nor pie"
      ],
      "answer": 0,
      "evidence": "Soup contains no dairy ingredients.",
      "reasons": [
       "Çorbanın süt ürünü içermediği belirtiliyor.",
       "Börek peynir içerir.",
       "İkisi birden değildir.",
       "Çorba açıkça bu koşulu karşılar."
      ]
     },
     {
      "skill": "inference",
      "prompt": "A guest who ordered at 4:45 should go where to collect the food?",
      "options": [
       "To the garden entrance after 5:30",
       "To the courtyard counter before 5",
       "To the concert ticket desk",
       "To the garden entrance immediately"
      ],
      "answer": 0,
      "evidence": "Orders placed before 5 p.m. can be collected at the garden entrance from 5:30.",
      "reasons": [
       "Erken siparişin teslim yeri ve başlangıç saati eşleştirilir.",
       "Avlu sonradan kalan porsiyonlar içindir.",
       "Bilet masası teslim noktası değil.",
       "Teslim hemen değil 5.30’dan başlar."
      ]
     }
    ]
   },
   {
    "title": "Photo Club Loan",
    "topic": "Student life",
    "format": "Email",
    "level": "Orta",
    "text": "From: Photo Club\nSubject: Camera loan request\nNina, we can lend you the camera from Monday to Thursday. The tripod must stay in the studio because another group uses it every evening. There is no loan fee, but you must leave your membership card with the desk until the camera is returned. Please email us one sample image afterward. We may display it in our newsletter, but we will ask your permission before publishing it. — Tomas",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What must Nina leave at the desk?",
      "options": [
       "Her membership card",
       "A loan payment",
       "The tripod",
       "A printed photograph"
      ],
      "answer": 0,
      "evidence": "leave your membership card with the desk",
      "reasons": [
       "Üyelik kartı geçici olarak bırakılmalı.",
       "Ödünç alma ücreti yok.",
       "Tripod zaten stüdyoda kalır; Nina’nın bırakacağı teminat değil.",
       "Örnek fotoğraf sonra epostalanacak."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why is the tripod unavailable for Nina’s project?",
      "options": [
       "It is needed regularly at its current location",
       "It requires repairs before Thursday",
       "It belongs to a nonmember",
       "It is more expensive to borrow than the camera"
      ],
      "answer": 0,
      "evidence": "another group uses it every evening",
      "reasons": [
       "Her akşam başka grup kullandığı için yerinde kalır.",
       "Tamir sorunu verilmemiş.",
       "Mülkiyet bilgisi yok.",
       "Ücret farkından söz edilmez."
      ]
     },
     {
      "skill": "negative",
      "prompt": "Which action has NOT yet been authorized?",
      "options": [
       "Publishing Nina’s image",
       "Lending the camera during the stated period",
       "Receiving a sample image by email",
       "Keeping the tripod in the studio"
      ],
      "answer": 0,
      "evidence": "ask your permission before publishing it",
      "reasons": [
       "Yayımlama için ayrıca izin alınacak.",
       "Kamera ödüncü onaylanmış.",
       "Eposta örneği talep edilmiş.",
       "Tripodun kalacağı kesin."
      ]
     }
    ]
   },
   {
    "title": "The Missing Poster",
    "topic": "Workplace",
    "format": "Text exchange",
    "level": "Başlangıç",
    "text": "Jules: The poster looks different from the proof. The title is cut off.\nRavi: The printer used the old file. I have asked for replacements. Please keep the current copies for the scrap-paper box, but do not put them on noticeboards.\nJules: Should I tell the café to remove theirs too?\nRavi: Yes. They received the same batch.",
    "questions": [
     {
      "skill": "inference",
      "prompt": "What caused the problem with the posters?",
      "options": [
       "An outdated version was printed",
       "The approved title was too long",
       "The café changed the design",
       "The noticeboards were too small"
      ],
      "answer": 0,
      "evidence": "The printer used the old file.",
      "reasons": [
       "Eski dosyanın basılması sorun kaynağıdır.",
       "Onaylı başlığın uzunluğu söylenmiyor.",
       "Kafe tasarımı değiştirmemiş.",
       "Pano boyutu ilgisiz."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What should happen to the current copies?",
      "options": [
       "They should be used as scrap paper",
       "They should be displayed until replacements arrive",
       "They should be sent back to the café",
       "They should be corrected by hand"
      ],
      "answer": 0,
      "evidence": "keep the current copies for the scrap-paper box",
      "reasons": [
       "Atık kağıt kutusunda yeniden kullanım isteniyor.",
       "Sergilenmeleri açıkça yasaklanmış.",
       "Kafeye geri gönderme yok.",
       "Elle düzeltme talebi yok."
      ]
     }
    ]
   },
   {
    "title": "Instrument Sale Advertisement",
    "topic": "Shopping",
    "format": "Classified advertisement",
    "level": "Orta",
    "text": "FOR SALE: Student violin, full size, $180. Recently restrung; case and bow included. Small scratch on the back does not affect playing. Inspection available Tuesday or Friday after 6 p.m. I can bring it to Central Station for inspection, but buyers must collect it from my home after purchase. No shipping. Price is firm because the replacement strings are new. Contact Lina by text.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "Why does Lina mention the new strings at the end?",
      "options": [
       "To explain why she will not negotiate the price",
       "To warn that the violin needs immediate repairs",
       "To offer strings separately",
       "To justify charging extra for the bow"
      ],
      "answer": 0,
      "evidence": "Price is firm because the replacement strings are new.",
      "reasons": [
       "Yeni teller sabit fiyatın gerekçesidir.",
       "Yeni teller hemen tamir gerektirmez.",
       "Ayrı satış yok.",
       "Yay fiyata dahil."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What can take place at Central Station?",
      "options": [
       "An inspection of the violin",
       "Collection after purchase",
       "A shipping arrangement",
       "A meeting on any evening"
      ],
      "answer": 0,
      "evidence": "bring it to Central Station for inspection",
      "reasons": [
       "İstasyonda inceleme mümkün.",
       "Satın alındıktan sonra evden alınmalı.",
       "Kargo yapılmaz.",
       "Sadece salı veya cuma akşamı belirtilmiş."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Which buyer would this advertisement suit least?",
      "options": [
       "Someone who needs the violin mailed",
       "Someone seeking a case with the instrument",
       "Someone available Friday evening",
       "Someone willing to inspect a scratched instrument"
      ],
      "answer": 0,
      "evidence": "No shipping.",
      "reasons": [
       "Kargoya ihtiyaç duyan kişi için uygun değil.",
       "Kılıf dahil.",
       "Cuma akşamı inceleme mümkün.",
       "Çizik var ve inceleme yapılabilir."
      ]
     }
    ]
   }
  ],
  "academic": [
   {
    "title": "Carving the Unprinted Areas",
    "topic": "Visual art",
    "format": "Academic passage",
    "level": "Orta",
    "text": "In a relief print, the artist applies ink to the raised surface of a block and presses paper against it. The areas cut away from the block remain unprinted. This reverses an expectation familiar from drawing: instead of adding a dark mark wherever a line is wanted, the artist often removes material around the line that must remain.\n\nThe technique makes empty space an active part of planning. A narrow white line, for example, requires a groove deep enough not to receive ink. A narrow black line requires a raised ridge strong enough to survive repeated printing. Although the two lines may look equally delicate on paper, they present different practical problems on the block.\n\nPrinting also reverses the image from left to right. Letters that appear normal on the block emerge backward on paper. Artists can compensate by preparing reversed designs or by transferring a drawing onto the surface. These constraints do not merely limit artistic choices. They can encourage bold contrasts and simplified forms that suit the medium. Understanding a relief print therefore involves considering not only what the viewer sees, but also which parts the maker had to preserve and which parts had to be removed.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Which portion of a relief block transfers ink to paper?",
      "options": [
       "The surface left raised after carving",
       "The recessed areas cut to create white lines",
       "The whole block before any material is removed",
       "The paper’s grooves after it touches the block"
      ],
      "answer": 0,
      "evidence": "applies ink to the raised surface",
      "reasons": [
       "Oyma sonrası yüksek kalan yüzey basar.",
       "Oyuk beyaz bölgeler mürekkep almaz.",
       "Bütün blok eşit basmaz.",
       "Oyuklar kağıda değil bloğa yapılır."
      ]
     },
     {
      "skill": "relation",
      "prompt": "Why does the passage compare thin white and black lines?",
      "options": [
       "Similar printed lines can need different carved structures",
       "Both printed colors require equally strong raised ridges",
       "White lines are made by applying more ink than black lines",
       "Delicate lines are produced without removing any material"
      ],
      "answer": 0,
      "evidence": "they present different practical problems on the block",
      "reasons": [
       "Beyaz için oyuk, siyah için dayanıklı çıkıntı gerekir.",
       "Beyaz çizginin yapısı yüksek sırt değildir.",
       "Beyaz mürekkep fazlasıyla değil baskısız alanla oluşur.",
       "Oyma hassas çizgide de gerekir."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why would an artist reverse a written word before carving it?",
      "options": [
       "To counteract the reversal during printing",
       "To keep the written area free of ink",
       "To turn a raised letter into a white groove",
       "To preserve the same orientation on block and paper"
      ],
      "answer": 0,
      "evidence": "Printing also reverses the image from left to right.",
      "reasons": [
       "Baskıdaki ters dönüşü dengelemek için.",
       "Yazı baskıda mürekkep alabilir.",
       "Ters çizim harfi oyuğa dönüştürmez.",
       "Blok ve baskı aynı değil birbirinin tersidir."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "In this passage, “compensate” most nearly means",
      "options": [
       "adjust for an expected effect",
       "repeat an earlier design unchanged",
       "make a line physically stronger",
       "remove the parts intended to print"
      ],
      "answer": 0,
      "evidence": "compensate by preparing reversed designs",
      "reasons": [
       "Terslik etkisini dengeleyici ayar yapılır.",
       "Değiştirmeden tekrar değil.",
       "Çizgi dayanıklılığı başka teknik sorundur.",
       "Basacak kısımları kaldırmak telafi değil tasarımı bozar."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "Which statement best expresses the author’s point?",
      "options": [
       "Preserving and removing material shape the resulting image",
       "The method produces whatever is carved below the raised surface",
       "The printed image provides no evidence of technical choices",
       "Artists achieve contrast by avoiding the medium’s constraints"
      ],
      "answer": 0,
      "evidence": "They can encourage bold contrasts and simplified forms",
      "reasons": [
       "Koruma ve oyma ilişkisi görsel sonucu şekillendirir.",
       "Derin oyulan değil yüksek kalan bölüm basar.",
       "Görüntü teknik kararlarla ilişkilidir.",
       "Kısıtlar kaçınılacak engelden ziyade üslubu teşvik edebilir."
      ]
     }
    ],
    "structure": "process reversal and contrasting requirements"
   },
   {
    "title": "What Musical Notation Leaves Open",
    "topic": "Music",
    "format": "Academic passage",
    "level": "İleri",
    "text": "Written musical notation can preserve relationships among sounds without recording every detail of a performance. A score may specify pitch and duration quite precisely while leaving the exact shape of a phrase to the performer. This is not necessarily an incomplete attempt to copy sound. In some traditions, flexibility is part of what musicians expect notation to provide.\n\nConsider a melody shared by performers who have learned the same style through listening. They may recognize familiar patterns and know how to vary them appropriately, even when those variations are not written down. The score acts as a reminder within an existing body of knowledge. A reader unfamiliar with that knowledge may reproduce the written notes accurately yet miss features that make the performance sound convincing to experienced listeners.\n\nRecording technology seems to offer a solution because it preserves a particular realization of the music. However, a recording also selects one performance from many possible ones. Treating it as the sole correct model can obscure the range that the tradition permits. A score and a recording thus preserve different kinds of information. Neither can be judged only by how completely it replaces a living teacher, since teaching also explains which details are fixed and which may change.",
    "questions": [
     {
      "skill": "main-idea",
      "prompt": "What distinction does the passage develop?",
      "options": [
       "Scores and recordings preserve different aspects of performance",
       "Recordings preserve every performance that a tradition permits",
       "Scores become unnecessary once a musical style is recorded",
       "A score’s accuracy depends on replacing all unwritten knowledge"
      ],
      "answer": 0,
      "evidence": "A score and a recording thus preserve different kinds of information.",
      "reasons": [
       "Farklı bilgi türleri korunur; yaşanan stil bilgisi sürer.",
       "Kayıt olası icralardan yalnız birini tutar.",
       "Notanın işlevi bütünüyle kalkmaz.",
       "Yazısız bilgiyi tümüyle yerine koymak tek değerlendirme ölçütü değildir."
      ]
     },
     {
      "skill": "inference",
      "prompt": "An unfamiliar reader might play all written notes correctly but still sound unconvincing because",
      "options": [
       "The score relies partly on shared stylistic knowledge",
       "Pitch accuracy prevents variation within familiar patterns",
       "The reader gives written durations priority over pitch",
       "The recording rather than the score fixes every permitted choice"
      ],
      "answer": 0,
      "evidence": "miss features that make the performance sound convincing",
      "reasons": [
       "Stilin bazı özellikleri yazı dışında ortak bilgidir.",
       "Doğru perdeler stil varyasyonunu dışlamaz.",
       "Süre-perde tercihi değil yazılmayan özellikler sorun.",
       "Kayıt izin verilen seçeneklerin hepsini sabitlemez."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the author introduce recording technology?",
      "options": [
       "To test an apparent solution against a remaining limitation",
       "To show how recordings finally remove performance differences",
       "To establish that recordings contain less sound than scores",
       "To argue that notation is useful only before recording exists"
      ],
      "answer": 0,
      "evidence": "However, a recording also selects one performance",
      "reasons": [
       "Kayıt tek bir gerçekleşmeyi seçtiği için sınırı vardır.",
       "Farklı olası icralar sürer.",
       "Ses miktarı değil temsil türü tartışılır.",
       "Kayıt varken nota işlevsiz ilan edilmez."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "The word “obscure” is closest in meaning to",
      "options": [
       "hide from clear recognition",
       "preserve as one fixed example",
       "allow within a wider tradition",
       "explain through shared listening"
      ],
      "answer": 0,
      "evidence": "obscure the range that the tradition permits",
      "reasons": [
       "Tek kaydı tek doğru saymak olasılık aralığını görmeyi zorlaştırır.",
       "Koruma sonucu olabilir ama sözcüğün anlamı değil.",
       "İzin vermek değil görünmezleştirmek.",
       "Açıklamak karşıt anlam taşır."
      ]
     },
     {
      "skill": "detail",
      "prompt": "According to the passage, what can teaching explain?",
      "options": [
       "Which details must remain and which can vary",
       "Which recording should replace every written score",
       "Which written notes can be ignored by unfamiliar readers",
       "Which style can be understood without hearing it"
      ],
      "answer": 0,
      "evidence": "which details are fixed and which may change",
      "reasons": [
       "Öğretim sabit ve değişebilir ayrıntıları açıklar.",
       "Tek kaydın her notanın yerini alması savunulmaz.",
       "Yabancı okuyucuya notayı yok sayma tavsiyesi yok.",
       "Dinleme yoluyla stil bilgisi önemlidir."
      ]
     }
    ],
    "structure": "qualified comparison and apparent solution"
   },
   {
    "title": "Painting Before the Wall Dries",
    "topic": "Art conservation",
    "format": "Academic passage",
    "level": "İleri",
    "text": "A wall painting can be made by applying pigment to wet plaster or by painting on a dry surface with a binder. In the wet technique, commonly called fresco, the drying plaster helps incorporate pigment into its surface. In the dry technique, the binder attaches the color to a wall that has already hardened. The distinction concerns the attachment process rather than whether the finished painting looks moist.\n\nFresco imposes a particular working rhythm. Because only a limited area of fresh plaster can be painted before it dries, an artist divides a large composition into manageable sections. The boundaries between these sections can sometimes be detected in the finished wall. They offer clues about the sequence of work, although a visible boundary need not correspond to the edge of a figure or another feature in the design.\n\nPainting on dry plaster permits more time for revision and can add details unavailable in the initial wet stage. Yet those additions may age differently from pigment embedded in plaster. A single mural can therefore contain surfaces with different vulnerabilities. Conservators must identify the technique used in each area before choosing a treatment. Classifying the whole wall under one familiar label can conceal important differences within the painting itself.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What primarily distinguishes the wet and dry techniques?",
      "options": [
       "The process by which color attaches",
       "The amount of time a finished wall stays damp",
       "The number of plaster sections visible in the design",
       "The extent to which a painting can be revised afterward"
      ],
      "answer": 0,
      "evidence": "The distinction concerns the attachment process",
      "reasons": [
       "Tanım bağlanma sürecine dayanır.",
       "Bitmiş duvarın nemi tanım değildir.",
       "Bölüm sayısı freskonun iş süreciyle ilişkili ama temel tanım değil.",
       "Revizyon süresi sonuçtur; ayrımın temeli değil."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why might a fresco artist prepare small areas of plaster in sequence?",
      "options": [
       "To paint each section before its surface dries",
       "To keep each plaster boundary aligned with a figure",
       "To give every pigment a separate dry supporting layer",
       "To avoid making a sequence of work visible afterward"
      ],
      "answer": 0,
      "evidence": "before it dries",
      "reasons": [
       "Taze sıva kuruma süresi çalışma alanını sınırlar.",
       "Sınırlar figür kenarına denk gelmek zorunda değil.",
       "Kuru destek amaç değil.",
       "Sınırların sonradan görülebilmesi mümkün, kaçınma gerekçesi verilmez."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "What is the purpose of discussing the boundaries between plaster sections?",
      "options": [
       "To show how material evidence reveals work sequence",
       "To show how the original design required visible joins",
       "To identify later restoration as the source of every join",
       "To compare how strongly different pigments attach"
      ],
      "answer": 0,
      "evidence": "offer clues about the sequence of work",
      "reasons": [
       "Maddi sınırlar yapım sırasına ipucu verir.",
       "Görünür birleşim tasarımın hedefi olmak zorunda değil.",
       "Hepsi sonraki onarım sayılmaz.",
       "Bu bölüm pigmentlerin bağ gücünü karşılaştırmaz."
      ]
     },
     {
      "skill": "negative",
      "prompt": "Which claim is NOT supported by the passage?",
      "options": [
       "One technique label establishes how every area will age",
       "An artist can revise details on already dry plaster",
       "Some plaster joins remain detectable after painting",
       "A conservator should examine techniques area by area"
      ],
      "answer": 0,
      "evidence": "those additions may age differently",
      "reasons": [
       "Tek duvar farklı kırılgan yüzeyler içerebilir.",
       "Kuru uygulama revizyon sağlar.",
       "Bazı bölüm sınırları görülebilir.",
       "Koruma işlemi bölgesel tekniğe göre seçilmelidir."
      ]
     },
     {
      "skill": "relation",
      "prompt": "How does the final paragraph extend the earlier technical distinction?",
      "options": [
       "It links painting methods to area-specific conservation",
       "It treats every dry addition as evidence of later damage",
       "It makes the design’s figure boundaries determine treatment",
       "It argues that one method must have been used throughout"
      ],
      "answer": 0,
      "evidence": "identify the technique used in each area before choosing a treatment",
      "reasons": [
       "Teknik farklılık aynı duvarın bölgelerine özgü işlem gerektirir.",
       "Kuru ekleme mutlaka hasar sayılmaz.",
       "Figür sınırı teknik sınırla özdeş değildir.",
       "Bir duvarda birden fazla yöntem bulunabilir."
      ]
     }
    ],
    "structure": "classification applied to conservation"
   }
  ]
 },
 {
  "number": 13,
  "topic": "Plants, timing, and practical decisions",
  "words": [
   {
    "title": "Fruit Ripening",
    "topic": "Botany",
    "level": "Orta",
    "intro": "A fruit may change in several ways as it ripens.",
    "body": "Chemical changes soften tissues while stored starch becomes sugar inside the developing fruit during ripening. Colors can also shift as different pigments become visible. These changes make the fruit more attractive to animals that may carry its seeds elsewhere. However, ripeness does not mean that every fruit becomes equally sweet or soft. Different species have different strategies, and people often harvest cultivated fruits before the stage at which wild animals would normally eat them.",
    "notes": [
     "Changes: chemical ile nitelenen çoğul özne.",
     "Tissues: soften fiilinin nesnesi.",
     "Stored: starch adını niteleyen sıfat.",
     "Becomes: tekil starch ile uyumlu fiil.",
     "Inside: meyvenin içindeki konumu belirtir.",
     "Developing: fruit adının sıfatıdır.",
     "During: olgunlaşma süresini tanıtır.",
     "Colors: yeni cümlenin çoğul öznesi.",
     "Also: ek bir değişiklik bildirir.",
     "As: aynı süreçteki değişimi bağlar."
    ]
   },
   {
    "title": "The Leaf Surface",
    "topic": "Botany",
    "level": "Orta",
    "intro": "Leaves face sunlight, rain, and moving air throughout their lives.",
    "body": "Waxy surfaces reduce water loss because they form barriers against evaporation from exposed leaf tissues. This covering must still allow the plant to exchange gases through specialized openings. Its thickness varies among species and can influence how water gathers into drops. A shiny leaf is therefore not simply polished by rain. Its appearance may reflect structures produced during growth, although dust and damage can alter the surface after the leaf has fully developed.",
    "notes": [
     "Surfaces: waxy ile nitelenen çoğul özne.",
     "Water: loss adının niteleyicisidir.",
     "Because: neden yan cümlesini başlatır.",
     "Form: they öznesinin fiili.",
     "Against: barriers against kalıbındaki edat.",
     "From: buharlaşmanın kaynağını bildirir.",
     "Leaf: tissues adını niteler.",
     "This: önceki covering düşüncesine gönderme.",
     "Must: gereklilik yardımcısı.",
     "Allow: must sonrasında yalın fiil."
    ]
   },
   {
    "title": "Plant Collections",
    "topic": "Science practice",
    "level": "Orta",
    "intro": "A dried plant specimen preserves evidence of a particular collection.",
    "body": "Collectors record locations carefully because labels connect physical specimens with information about their original habitats. Without those details, even well preserved material loses much of its scientific value. Researchers may revisit a site to see whether a species still grows there, or compare flowering dates across decades. The collection does not preserve the entire living environment. Instead, it provides a lasting reference whose usefulness depends on both the specimen and the records kept with it.",
    "notes": [
     "Record: çoğul collectors öznesinin fiili.",
     "Carefully: record fiilini niteler.",
     "Labels: because sonrasındaki çoğul özne.",
     "Physical: specimens adının sıfatıdır.",
     "With: connect with bağlantısının edatı.",
     "About: information about kalıbı.",
     "Original: habitats adının sıfatı.",
     "Without: bilgi yokluğunu başlatan edat.",
     "Details: those ile nitelenen çoğul ad.",
     "Well: preserved sözcüğünü niteleyen zarf."
    ]
   }
  ],
  "daily": [
   {
    "title": "Community Garden Bed Exchange",
    "topic": "Neighborhood",
    "format": "Notice",
    "level": "Başlangıç",
    "text": "Garden notice\nPlot holders may exchange beds before planting begins on April 12. Both holders must sign the exchange sheet by April 8. Unoccupied beds are assigned from the waiting list and cannot be claimed through an exchange. The shed key remains with the original registered household even if its bed location changes.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What must happen by April 8?",
      "options": [
       "Both people must sign the exchange sheet",
       "Planting must be completed",
       "Unused beds must be cleared",
       "Every shed key must be returned"
      ],
      "answer": 0,
      "evidence": "Both holders must sign the exchange sheet by April 8.",
      "reasons": [
       "8 Nisan ortak imza son tarihidir.",
       "Ekim 12 Nisan’da başlar; bitiş verilmez.",
       "Boş yatak temizliği istenmiyor.",
       "Anahtar asıl hanede kalır."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Which request would have to use the waiting-list process?",
      "options": [
       "A request for a currently unoccupied bed",
       "A signed exchange between two current holders",
       "A change in the location of an existing holder’s bed",
       "A request to retain the original household’s shed key"
      ],
      "answer": 0,
      "evidence": "Unoccupied beds are assigned from the waiting list",
      "reasons": [
       "Boş yataklar bekleme listesiyle verilir.",
       "İki mevcut sahibin takası ayrı süreçtir.",
       "Mevcut yatak yeri takasla değişebilir.",
       "Anahtarın korunması zaten kuraldır."
      ]
     }
    ]
   },
   {
    "title": "Plant-shop Order",
    "topic": "Shopping",
    "format": "Order email",
    "level": "Orta",
    "text": "Subject: Your balcony planter order\nYour wooden planters are ready, but the liner sheets have not arrived. You may collect the planters now and receive the liners by post next week at no extra charge. Alternatively, we can hold the entire order until it is complete. Please tell us your preference by Friday; if we do not hear from you, we will keep the order together. The soil you requested is reserved and will not be sold to another customer.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "What decision does the shop need from the customer?",
      "options": [
       "Whether to collect part of the order before the rest arrives",
       "Whether to replace wooden planters with another material",
       "Whether to cancel the reserved soil",
       "Whether to pay for faster delivery of the planters"
      ],
      "answer": 0,
      "evidence": "collect the planters now and receive the liners by post next week",
      "reasons": [
       "Kısmi teslim veya tüm siparişi bekleme seçimi istenir.",
       "Malzeme değişimi önerilmiyor.",
       "Toprak ayrılmış; iptal kararı istenmiyor.",
       "Ek ücret yok; hızlı saksı kargosu önerilmiyor."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What will happen if the customer does not reply?",
      "options": [
       "The shop will wait until the full order is ready",
       "The ready planters will be mailed immediately",
       "The soil reservation will be canceled",
       "The liners will be replaced with soil"
      ],
      "answer": 0,
      "evidence": "we will keep the order together",
      "reasons": [
       "Yanıt yoksa tamamını birlikte tutacaklar.",
       "Hazır saksı otomatik kargolanmaz.",
       "Toprak başka müşteriye satılmayacak.",
       "Ürün değişimi yapılmaz."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Which item is causing the incomplete order?",
      "options": [
       "The liner sheets",
       "The wooden planters",
       "The reserved soil",
       "The postage payment"
      ],
      "answer": 0,
      "evidence": "the liner sheets have not arrived",
      "reasons": [
       "Eksik olan astar levhalarıdır.",
       "Ahşap saksılar hazır.",
       "Toprak ayrılmış.",
       "Posta ücretsiz; ödeme beklenmiyor."
      ]
     }
    ]
   },
   {
    "title": "Market Stall Location",
    "topic": "Local services",
    "format": "Short message",
    "level": "Başlangıç",
    "text": "Pavel: The seed seller is not by the fountain today. Has she left?\nAsha: No, the fountain area is being cleaned. She is under the railway bridge until noon, then in her usual spot. She asked customers to bring coins because her card reader has stopped working.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Where can customers find the seller before noon?",
      "options": [
       "Under the railway bridge",
       "Beside the fountain",
       "At the railway ticket counter",
       "Inside the cleaning office"
      ],
      "answer": 0,
      "evidence": "under the railway bridge until noon",
      "reasons": [
       "Öğlene kadar köprü altında.",
       "Çeşme yanına öğleden sonra döner.",
       "Bilet gişesi değil.",
       "Temizlik bürosu yok."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why might a customer need to change payment plans?",
      "options": [
       "Card payments are temporarily unavailable",
       "Seed prices have increased",
       "The seller is giving away all seeds",
       "Only advance purchases are accepted"
      ],
      "answer": 0,
      "evidence": "her card reader has stopped working",
      "reasons": [
       "Kart cihazı çalışmadığı için nakit gerekir.",
       "Fiyat değişimi yok.",
       "Ücretsiz dağıtım değil.",
       "Ön alım şartı belirtilmiyor."
      ]
     }
    ]
   },
   {
    "title": "Tree-label Volunteer Brief",
    "topic": "Volunteering",
    "format": "Instructions",
    "level": "Orta",
    "text": "Label team — Sunday task\nMatch each new label to the number on the tree’s existing tag, not to its position on the map. Two trees were moved after the map was printed. Leave an old label in place until you have checked that its replacement has the same number. If a number cannot be read, photograph the tag and send it to Rosa; do not guess from leaf shape. Finished labels should face the main path so visitors can read them without entering the beds.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Which information should volunteers use to match labels?",
      "options": [
       "The number on each existing tag",
       "The tree’s mapped position",
       "The shape of the leaves",
       "The distance from the main path"
      ],
      "answer": 0,
      "evidence": "the number on the tree’s existing tag",
      "reasons": [
       "Eşleştirme mevcut etiket numarasıyla yapılmalı.",
       "Harita yerleri güncel olmayabilir.",
       "Yaprak şekliyle tahmin yasak.",
       "Yola uzaklık eşleştirme bilgisi değil."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why are volunteers warned against relying on the map?",
      "options": [
       "It no longer shows every tree in its present position",
       "It does not show any numbers",
       "It was designed only for photographers",
       "It indicates label direction rather than tree location"
      ],
      "answer": 0,
      "evidence": "Two trees were moved after the map was printed.",
      "reasons": [
       "İki ağaç harita basıldıktan sonra taşınmış.",
       "Haritanın numarasız olduğu söylenmiyor.",
       "Fotoğrafçı amacı yok.",
       "Harita konum için kullanılıyor ama kısmen eski."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What should a volunteer do with a tree whose tag is unreadable?",
      "options": [
       "Seek clarification while keeping the old label in place",
       "Remove its label and choose the nearest mapped name",
       "Match it by leaf shape before taking a photograph",
       "Turn the old label toward the path and mark the task finished"
      ],
      "answer": 0,
      "evidence": "photograph the tag and send it to Rosa",
      "reasons": [
       "Tahmin yerine fotoğrafla teyit istenir; eşleşme kontrol edilmeden eski etiket kalkmaz.",
       "Haritayla tahmin güvenilir değil.",
       "Yaprak şekliyle tahmin özellikle yasak.",
       "Okunamayan etiketle görev tamamlanmış sayılamaz."
      ]
     }
    ]
   }
  ],
  "academic": [
   {
    "title": "Leaf Openings and Competing Needs",
    "topic": "Plant biology",
    "format": "Academic passage",
    "level": "Orta",
    "text": "A leaf needs carbon dioxide from the air to build sugars through photosynthesis. However, opening a route for carbon dioxide also permits water vapor to escape. Small pores called stomata therefore participate in a tradeoff: closing them helps conserve water but limits the supply of a material needed for growth. Keeping them open has the opposite benefits and costs.\n\nThe pores are controlled by pairs of guard cells. Changes in these cells alter the width of the opening, allowing a plant to respond to conditions rather than maintain one setting throughout the day. The response depends on several signals, including light and the plant’s water status. Thus, a leaf exposed to sunlight does not necessarily keep all its stomata wide open.\n\nThis arrangement helps explain why water shortage can slow growth before a leaf becomes visibly damaged. Restricting gas exchange can reduce the rate at which sugars are made even while the leaf remains green. It would nevertheless be misleading to describe closure simply as a failure. By limiting immediate water loss, the same response can help the plant survive a period in which rapid growth would be costly. The useful setting depends on which need is most pressing.",
    "questions": [
     {
      "skill": "main-idea",
      "prompt": "What central tension does the passage explain?",
      "options": [
       "Open pores admit carbon dioxide but also release water",
       "Gas intake and water loss can be regulated independently",
       "Closing pores conserves water without restricting sugar production",
       "Visible leaf damage must occur before gas exchange changes"
      ],
      "answer": 0,
      "evidence": "opening a route for carbon dioxide also permits water vapor to escape",
      "reasons": [
       "Aynı açıklığın iki karşıt etkisi anlatılır.",
       "İki etki aynı açıklıkla bağlantılıdır.",
       "Kapanma CO2 ve şeker yapımını sınırlayabilir.",
       "Görünür hasardan önce büyüme yavaşlayabilir."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What directly changes the width of a stomatal opening?",
      "options": [
       "Changes within the paired guard cells",
       "A decrease in the leaf’s sugar production",
       "The time that visible leaf damage first appears",
       "A direct opening effect produced by sunlight alone"
      ],
      "answer": 0,
      "evidence": "Changes in these cells alter the width of the opening",
      "reasons": [
       "Doğrudan açıklık ayarı bekçi hücrelerindedir.",
       "Şeker azalması olası sonuçtur; açma mekanizması değil.",
       "Hasar anı mekanizma olarak verilmez.",
       "Işık tek başına açıklığı belirlemez."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why can growth slow while a water-stressed leaf still looks green?",
      "options": [
       "Limited carbon intake can reduce sugars before color changes",
       "Water shortage slows growth only after green pigment disappears",
       "Closing pores preserves the carbon supply while preventing water loss",
       "A green leaf must retain the same rate of sugar production"
      ],
      "answer": 0,
      "evidence": "before a leaf becomes visibly damaged",
      "reasons": [
       "Gaz alışverişi azalması görünür hasardan önce üretimi sınırlar.",
       "Hasar öncesi yavaşlama açıkça belirtilir.",
       "Kapanma karbon girişini de sınırlar.",
       "Yeşil görünüş sabit üretim hızı kanıtı değildir."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "The phrase “most pressing” means",
      "options": [
       "most urgent under current conditions",
       "most important for immediate growth alone",
       "most responsive to sunlight alone",
       "most visible in the leaf’s appearance"
      ],
      "answer": 0,
      "evidence": "which need is most pressing",
      "reasons": [
       "O andaki öncelikli ihtiyacı anlatır.",
       "Hayatta kalma büyümeden öncelikli olabilir.",
       "Birden çok sinyal rol alır.",
       "Görünürlük değil ihtiyaç önceliği nitelenir."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the author warn against calling closure simply a failure?",
      "options": [
       "A growth cost can accompany a survival benefit",
       "Closure protects growth by preserving unrestricted gas intake",
       "A green leaf can afford to lose water without limit",
       "The leaf must fail to respond before closure becomes useful"
      ],
      "answer": 0,
      "evidence": "help the plant survive a period",
      "reasons": [
       "Büyümeyi azaltan yanıt su koruyup sağkalıma yardım edebilir.",
       "CO2 girişi sınırsız kalmaz.",
       "Yeşillik sınırsız su kaybına izin vermez.",
       "Kapanma koşullara verilen yanıtın kendisidir."
      ]
     }
    ],
    "structure": "tradeoff and counterintuitive consequence"
   },
   {
    "title": "Why Some Seeds Wait",
    "topic": "Plant biology",
    "format": "Academic passage",
    "level": "İleri",
    "text": "The presence of water does not guarantee that a living seed will germinate immediately. Some seeds remain dormant until they receive additional environmental signals. This delay can prevent a young plant from emerging during a short favorable interval that will soon be followed by conditions it cannot survive.\n\nFor certain species, a period of cold followed by warmer conditions provides a useful sequence. Cold alone might occur early in winter, while warmth alone might arrive during a brief autumn spell. Responding to the sequence rather than either signal separately makes germination more likely after the main winter period has passed. Other species respond to different cues, so no single treatment releases dormancy in every kind of seed.\n\nEven seeds produced by one plant need not behave identically. If some germinate promptly while others remain in the soil, an unexpected failure of the first group does not eliminate the entire opportunity for reproduction. The waiting seeds form a reserve across time rather than across places. This strategy has a cost, because a seed that delays may miss a genuinely favorable season or be eaten before it grows. Dormancy therefore distributes risk; it does not remove risk or imply that an inactive seed is dead.",
    "questions": [
     {
      "skill": "inference",
      "prompt": "Why can a sequence of cold followed by warmth be more informative than warmth alone?",
      "options": [
       "It can separate a seasonal change from brief autumn warmth",
       "It establishes that every warm interval is safe for seedlings",
       "It removes the effect of water on the timing of germination",
       "It indicates that the cold interval should occur after warming"
      ],
      "answer": 0,
      "evidence": "warmth alone might arrive during a brief autumn spell",
      "reasons": [
       "Sıra kısa sıcaklıkla kış sonrasını ayırmayı kolaylaştırır.",
       "Her sıcak aralık güvenli sayılmaz.",
       "Su gereksinimi kaldırılmaz.",
       "Verilen örnekte soğuk sonra sıcak gerekir."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What can differ among seeds from one parent plant?",
      "options": [
       "How soon they begin to germinate",
       "Whether dormant seeds count as offspring",
       "Whether their parent produced them in soil",
       "Which environmental signal every species shares"
      ],
      "answer": 0,
      "evidence": "some germinate promptly while others remain in the soil",
      "reasons": [
       "Aynı bitkinin tohumları farklı zamanlarda çimlenebilir.",
       "Yavru sayılma ayrımı yok.",
       "Üretilme yeri tartışılmıyor.",
       "Türlerin evrensel sinyali olmadığı belirtilir."
      ]
     },
     {
      "skill": "relation",
      "prompt": "What does the phrase “a reserve across time rather than across places” emphasize?",
      "options": [
       "Opportunities can be spread among different seasons",
       "The reserve depends on reaching several distant habitats",
       "Later seeds germinate only after moving from their parent",
       "Seeds in one place must all emerge in the same season"
      ],
      "answer": 0,
      "evidence": "The waiting seeds form a reserve across time",
      "reasons": [
       "Risk farklı mevsimlere dağıtılır.",
       "Mekânsal dağılma karşılaştırılan alternatif, burada esas değil.",
       "Bekleyen tohumun taşınması şart değil.",
       "Aynı yerde tohumlar farklı zamanlarda çıkabilir."
      ]
     },
     {
      "skill": "negative",
      "prompt": "Which statement goes beyond what the passage supports?",
      "options": [
       "Waiting ensures that germination occurs in a safe season",
       "A delay may result in missing a genuinely good season",
       "Different species may require different dormancy cues",
       "A living seed may remain inactive despite available water"
      ],
      "answer": 0,
      "evidence": "it does not remove risk",
      "reasons": [
       "Bekleme riski azaltma stratejisidir; güvenlik garantisi değildir.",
       "Bu maliyet açıkça belirtilir.",
       "Tek evrensel işlem olmadığı anlatılır.",
       "İlk paragraf bu ayrımı kurar."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "In the opening paragraph, “favorable” is closest in meaning to",
      "options": [
       "suitable for a young plant",
       "long enough to complete every stage",
       "predictable from warmth alone",
       "free from the costs of delayed growth"
      ],
      "answer": 0,
      "evidence": "a short favorable interval",
      "reasons": [
       "Genç bitki için elverişli koşul kastedilir.",
       "Uygun aralık kısa da olabilir.",
       "Sıcaklık tek başına güvenilir değil.",
       "Gecikme maliyeti sözcüğün anlamı değildir."
      ]
     }
    ],
    "structure": "signal sequence and risk distribution"
   },
   {
    "title": "Two Plants in One Fruit Tree",
    "topic": "Horticulture",
    "format": "Academic passage",
    "level": "İleri",
    "text": "A grafted fruit tree combines the upper portion of one plant with the rooted lower portion of another. The upper part, called the scion, usually determines the variety of fruit produced. The rootstock contributes traits connected with the roots and overall growth. The tree is therefore not a blend in which every part acquires an identical mixture of both plants’ characteristics.\n\nThis division allows growers to keep a desirable fruit variety while changing how the tree performs in a particular setting. A rootstock that limits tree size can make harvesting easier, for instance, without requiring the grower to abandon the chosen fruit variety. Suitability still depends on compatibility between the two parts and on local growing conditions. One successful combination is not automatically the best choice everywhere.\n\nThe junction must also be managed carefully. If a shoot grows from below the graft, it belongs to the rootstock rather than to the scion. Allowing it to develop can produce growth unlike the variety the grower intended to cultivate. Likewise, the scion may form its own roots if planted too deeply, reducing the influence of the selected rootstock. These possibilities show why understanding the tree’s construction matters after the joining operation is complete, not only while the graft is being made.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "Which part normally determines the fruit variety?",
      "options": [
       "The upper scion portion",
       "The rooted lower portion",
       "Any branch emerging near the base",
       "The joining point considered separately"
      ],
      "answer": 0,
      "evidence": "The upper part, called the scion, usually determines the variety of fruit produced.",
      "reasons": [
       "Çeşidi genellikle üst kalem belirler.",
       "Anaç kök ve genel büyümeye katkı verir.",
       "Aşı altı dal anaçtandır.",
       "Bağlantı noktasının tek başına çeşidi belirlediği söylenmez."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the author mention a rootstock that limits size?",
      "options": [
       "Size and fruit variety can be selected through different parts",
       "Changing size requires a change in the chosen fruit variety",
       "Smaller rootstocks remove the need to check local conditions",
       "The rootstock and scion contribute identical characteristics"
      ],
      "answer": 0,
      "evidence": "without requiring the grower to abandon the chosen fruit variety",
      "reasons": [
       "Boyut ve çeşit farklı parçaların katkısıyla seçilebilir.",
       "Çeşidi terk etmek gerekmediği belirtilir.",
       "Yerel koşullar önemli kalır.",
       "Parçaların rolleri farklıdır."
      ]
     },
     {
      "skill": "inference",
      "prompt": "A shoot emerging below the graft may concern a grower because",
      "options": [
       "It may differ from the selected fruit-bearing upper part",
       "It shows that the scion has begun rooting into the soil",
       "It confirms that the two parts now share every characteristic",
       "It demonstrates that the graft no longer affects the rootstock"
      ],
      "answer": 0,
      "evidence": "it belongs to the rootstock rather than to the scion",
      "reasons": [
       "Alt sürgün anaca aittir ve kalemden farklı olabilir.",
       "Kalemin köklenmesi ayrı durumdur.",
       "Özelliklerin tümü özdeşleşmez.",
       "Aşı etkisinin bitmesi bu sürgünden çıkmaz."
      ]
     },
     {
      "skill": "relation",
      "prompt": "How is planting the scion too deeply similar to keeping a shoot below the graft?",
      "options": [
       "Both may disrupt the intended roles of the joined parts",
       "Both make the scion depend more completely on the rootstock",
       "Both ensure that all future growth comes from the scion",
       "Both necessarily prevent the original graft from joining"
      ],
      "answer": 0,
      "evidence": "reducing the influence of the selected rootstock",
      "reasons": [
       "Alt sürgün ve kalemin kendi kökü amaçlanan iş bölümünü bozabilir.",
       "Kalemin kökü anaç bağımlılığını azaltır.",
       "Alt sürgün kalemden gelmez.",
       "Sorun birleşmeden sonraki bakımda da oluşabilir."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "The passage presents grafting as a technique that",
      "options": [
       "Combines distinct roles that need continued management",
       "Blends the joined plants’ traits evenly into every part",
       "Selects a combination that then suits every growing site",
       "Changes the roots without affecting how the tree grows"
      ],
      "answer": 0,
      "evidence": "matters after the joining operation is complete",
      "reasons": [
       "Parça rolleri ve süren bakım birlikte anlatılır.",
       "Eşit karışım tanımı reddedilir.",
       "Her yer için aynı seçim uygun değildir.",
       "Anaç genel büyümeyi de etkiler."
      ]
     }
    ],
    "structure": "part-whole distinction and management consequences"
   }
  ]
 },
 {
  "number": 14,
  "topic": "Buildings, sound, and shared spaces",
  "words": [
   {
    "title": "A Building Model",
    "topic": "Architecture",
    "level": "Orta",
    "intro": "Architects use models to examine more than the appearance of a building.",
    "body": "Small models reveal relationships between spaces that remain difficult to recognize from flat drawings alone. The removable roof can expose internal circulation, allowing designers to trace possible routes through rooms. Materials and colors may be simplified so that viewers concentrate on the arrangement rather than decorative details. The model does not reproduce every feature of the finished building. Its usefulness comes partly from selecting which features to show clearly for a particular design question.",
    "notes": [
     "Models: small ile nitelenen çoğul özne.",
     "Relationships: reveal fiilinin nesnesi.",
     "Spaces: between edatından sonra çoğul isim.",
     "Remain: that yan cümlesinin fiili.",
     "To: difficult to recognize kalıbı.",
     "From: bilgi kaynağı olan çizimleri tanıtır.",
     "Drawings: flat ile nitelenen çoğul isim.",
     "The: söz konusu removable roof adını tanıtan belirli tanımlık.",
     "Roof: removable ile nitelenen isim.",
     "Expose: can sonrasındaki yalın fiil."
    ]
   },
   {
    "title": "Doorway Wear",
    "topic": "Material culture",
    "level": "Orta",
    "intro": "Repeated movement leaves recognizable marks on building materials.",
    "body": "Stone thresholds develop hollows where many feet follow similar routes through the same narrow opening. The pattern may reveal which entrance people used most often, but it does not directly provide the number of visitors. Hardness of the stone, footwear, and the duration of use all affect the amount of wear. A shallow hollow can represent long use on a resistant surface. Interpreting such traces therefore requires attention to the material as well as the movement.",
    "notes": [
     "Thresholds: stone ile nitelenen çoğul isim.",
     "Hollows: develop fiilinin nesnesi.",
     "Many: feet önündeki miktar belirleyicisi.",
     "Follow: feet öznesinin fiili.",
     "Routes: similar ile nitelenen çoğul isim.",
     "The: same narrow opening önündeki tanımlık.",
     "Narrow: opening adını niteleyen sıfat.",
     "The: önceki aşınma pattern sözcüğünü tanıtan belirleyici.",
     "May: olasılık bildiren yardımcı fiil.",
     "Which: entrance seçimini tanıtan soru sözcüğü."
    ]
   },
   {
    "title": "Window Shutters",
    "topic": "Building design",
    "level": "Orta",
    "intro": "Window shutters can influence both comfort and privacy.",
    "body": "Movable panels control sunlight while narrow gaps permit air to enter rooms during warm weather. Their position can be adjusted as the sun moves, providing shade without closing the window completely. Solid shutters offer different benefits from slatted ones, especially when occupants want darkness. The choice depends on local conditions and on how a room is used. An effective design must therefore consider daily routines rather than assume that every window serves an identical purpose.",
    "notes": [
     "Panels: movable ile nitelenen çoğul özne.",
     "Sunlight: control fiilinin nesnesi.",
     "Narrow: gaps adının sıfatı.",
     "Permit: gaps öznesinin fiili.",
     "To: permit air to enter kalıbı.",
     "Rooms: enter fiilinin nesnesi.",
     "Warm: weather adının sıfatı.",
     "Their: panellerin konumuna gönderme.",
     "Can: olasılık/yeterlilik yardımcısı.",
     "Adjusted: be ile edilgen yapı."
    ]
   }
  ],
  "daily": [
   {
    "title": "Shared Desk Booking",
    "topic": "Workplace",
    "format": "Booking policy",
    "level": "Başlangıç",
    "text": "Desk-share pilot\nReserve a desk for either the morning or afternoon, not for a whole day. If you need both periods, release the first booking before requesting the second at noon. Reservations unused fifteen minutes after the start time become available to everyone. Lockers are booked separately and do not expire when a desk booking ends.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "When may a participant request a second period?",
      "options": [
       "At noon, after releasing the first booking",
       "Whenever the first reservation is made",
       "Only the next morning",
       "Fifteen minutes before the first period begins"
      ],
      "answer": 0,
      "evidence": "requesting the second at noon",
      "reasons": [
       "İlk rezervasyon bırakılıp öğlen ikincisi istenebilir.",
       "Başta iki dönem ayrılamaz.",
       "Ertesi gün şartı yok.",
       "On beş dakika kullanım düşme süresidir."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What remains valid after a desk reservation ends?",
      "options": [
       "A separately booked locker reservation",
       "A desk reservation for the next full day",
       "An unused desk held for more than fifteen minutes",
       "A second period booked automatically"
      ],
      "answer": 0,
      "evidence": "Lockers are booked separately and do not expire",
      "reasons": [
       "Dolap rezervasyonu masa bitişine bağlı değildir.",
       "Tam gün rezervasyon yapılamaz.",
       "Kullanılmayan masa on beş dakika sonra açılır.",
       "İkinci dönem otomatik verilmez."
      ]
     }
    ]
   },
   {
    "title": "Apartment Window Work",
    "topic": "Housing",
    "format": "Building-manager email",
    "level": "Orta",
    "text": "Residents,\nThe painters will work on the courtyard-facing window frames on Wednesday. Please close those windows before leaving home. Street-facing windows will not be affected. Anyone who normally stores plants on an outside sill should bring them indoors; workers cannot move residents’ belongings. The courtyard will remain open as a passage, but its benches will be covered and unavailable. If rain postpones the work, we will post a new date in the lobby rather than send a second email.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "What is the manager’s main aim?",
      "options": [
       "To explain preparations and access arrangements for scheduled work",
       "To ask residents to choose a paint color",
       "To announce permanent closure of the courtyard",
       "To request that residents hire their own painters"
      ],
      "answer": 0,
      "evidence": "Please close those windows before leaving home.",
      "reasons": [
       "Eposta hazırlık ve kullanım düzenini bildirir.",
       "Renk seçimi istenmez.",
       "Avlu geçişe açık kalır.",
       "İşçiler planlanmış; bireysel işe alım yok."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Which action is requested from residents with plants on outside sills?",
      "options": [
       "Bring the plants inside",
       "Ask the painters to move the plants",
       "Leave the plants on courtyard benches",
       "Move the plants to street-facing frames"
      ],
      "answer": 0,
      "evidence": "bring them indoors",
      "reasons": [
       "Bitkiler içeri alınmalı.",
       "İşçiler eşyaları taşıyamaz.",
       "Banklar da kullanılamayacak.",
       "Diğer pencere çerçevesine taşıma talebi yok."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Where should residents look if Wednesday’s work is delayed by rain?",
      "options": [
       "At the lobby notice for a replacement date",
       "In a second email sent automatically",
       "On the covered courtyard benches",
       "On a list of street-facing apartments"
      ],
      "answer": 0,
      "evidence": "post a new date in the lobby rather than send a second email",
      "reasons": [
       "Yeni tarih lobide duyurulacak.",
       "İkinci eposta gönderilmeyecek.",
       "Banklar duyuru noktası olarak verilmez.",
       "Daire listesi anlatılmıyor."
      ]
     }
    ]
   },
   {
    "title": "Lost Key Notice",
    "topic": "Public services",
    "format": "Notice",
    "level": "Başlangıç",
    "text": "Found near West Hall: a single brass key with a blue tag. The tag has a name, but we will not publish it. To claim the key, tell the library desk the name on the tag. No photograph or proof of purchase is needed.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "How can the owner identify the key?",
      "options": [
       "By stating the name on its tag",
       "By providing its purchase receipt",
       "By submitting a photograph of the hallway",
       "By naming the person who found it"
      ],
      "answer": 0,
      "evidence": "tell the library desk the name on the tag",
      "reasons": [
       "Etiketteki isim söylenmeli.",
       "Satın alma kanıtı istenmiyor.",
       "Fotoğraf gerekmez.",
       "Bulucunun adı şart değil."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why is the name probably omitted from the public notice?",
      "options": [
       "It can help distinguish the owner from other claimants",
       "The tag has become unreadable",
       "The library has already removed the tag",
       "The notice asks the finder to return the key"
      ],
      "answer": 0,
      "evidence": "The tag has a name, but we will not publish it.",
      "reasons": [
       "Saklı bilgi sahipliği teyit etmek için kullanılabilir.",
       "İsim okunabilir; söylemesi isteniyor.",
       "Etiketin çıkarıldığı yok.",
       "Anahtar zaten bulunmuş durumda."
      ]
     }
    ]
   },
   {
    "title": "Walking-tour Update",
    "topic": "Travel",
    "format": "Itinerary email",
    "level": "Orta",
    "text": "Your Saturday walking tour\nMeet outside the station at 9:30. The historic tower is closed for maintenance, so we will spend its thirty-minute slot in the riverside market instead. The total tour time remains two hours. Your ticket includes the guide and the museum entrance, but market purchases are extra. Because the museum does not admit large bags, leave them at the station lockers before meeting us. The guide cannot wait while participants use the lockers.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What has replaced the planned tower visit?",
      "options": [
       "Time in the riverside market",
       "An extended museum visit",
       "A return trip to the station",
       "A stop at the station lockers"
      ],
      "answer": 0,
      "evidence": "spend its thirty-minute slot in the riverside market instead",
      "reasons": [
       "Kuleye ayrılan yarım saat pazara aktarılmış.",
       "Müze süresinin uzadığı söylenmiyor.",
       "İstasyona geri dönüş değişiklik değil.",
       "Dolaplar buluşmadan önce kullanılmalı."
      ]
     },
     {
      "skill": "negative",
      "prompt": "Which cost is NOT covered by the tour ticket?",
      "options": [
       "Shopping at the market",
       "The museum entrance",
       "The guide’s service",
       "Participation in the guided walk"
      ],
      "answer": 0,
      "evidence": "market purchases are extra",
      "reasons": [
       "Pazar alışverişi ekstra.",
       "Müze giriş ücreti dahil.",
       "Rehber dahil.",
       "Yürüyüş tura katılımın kendisi."
      ]
     },
     {
      "skill": "inference",
      "prompt": "A participant arriving with a large bag should plan to arrive",
      "options": [
       "before 9:30 to store it",
       "at 10:00 to meet the group at the tower",
       "at 9:30 and ask the guide to wait",
       "after the museum visit has ended"
      ],
      "answer": 0,
      "evidence": "leave them at the station lockers before meeting us",
      "reasons": [
       "Buluşma öncesi dolap işi tamamlanmalı.",
       "Kule zaten kapalı; geç katılım önerilmiyor.",
       "Rehber bekleyemez.",
       "Müze sonrasına ertelemek planı kaçırır."
      ]
     }
    ]
   }
  ],
  "academic": [
   {
    "title": "Why a Dome Pushes Outward",
    "topic": "Architecture",
    "format": "Academic passage",
    "level": "Orta",
    "text": "A masonry dome can cover a broad interior without a forest of columns, but its curved shape does not send every force straight downward. The blocks press against neighboring blocks, carrying much of the load through compression. Near the lower edge, however, the structure also tends to spread outward. A dome must therefore be considered together with whatever restrains its base.\n\nBuilders have addressed this problem in several ways. Thick supporting walls resist the outward push through their mass. Buttresses add support where the force must be contained, while a continuous ring can act like a belt around the base. These solutions may look quite different, yet each responds to a consequence of the dome’s geometry.\n\nLightening the upper portion of a dome reduces the load carried below, but it does not automatically remove every need for restraint. Likewise, increasing wall thickness can consume interior space and building material. A successful design coordinates the curved roof with its supports rather than treating the dome as an independent object placed on top. The visible opening beneath a dome may suggest freedom from supports; in fact, that open space depends on forces being redirected and contained around its perimeter.",
    "questions": [
     {
      "skill": "inference",
      "prompt": "Why is a dome’s base central to its design?",
      "options": [
       "Its lower edge tends to spread outward",
       "Its curve removes every force at the perimeter",
       "Its upper blocks need no contact with neighboring blocks",
       "Its mass is supported only along a central vertical line"
      ],
      "answer": 0,
      "evidence": "the structure also tends to spread outward",
      "reasons": [
       "Alt kenarda dışa itiş vardır.",
       "Çevredeki kuvvetler yok olmaz.",
       "Komşu bloklar basınç taşır.",
       "Yükün yalnız merkez çizgisine aktarılması anlatılmaz."
      ]
     },
     {
      "skill": "relation",
      "prompt": "What do thick walls, buttresses, and a continuous ring have in common?",
      "options": [
       "They resist spreading through different forms of support",
       "They reduce the upper dome’s weight by removing blocks",
       "They direct every load vertically without containing its base",
       "They create the same balance of material use and interior space"
      ],
      "answer": 0,
      "evidence": "each responds to a consequence of the dome’s geometry",
      "reasons": [
       "Farklı yapılar dışa açılmayı sınırlamaya hizmet eder.",
       "Bu çözümlerin hepsi üstte malzeme kaldırmaz.",
       "Tabanın tutulması önemlidir.",
       "Alan ve malzeme maliyetlerinin aynı olduğu söylenmiyor."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "In the passage, “restraint” refers to",
      "options": [
       "limiting movement at the base",
       "lightening the upper blocks",
       "passing compression between blocks",
       "reducing the building’s open interior"
      ],
      "answer": 0,
      "evidence": "whatever restrains its base",
      "reasons": [
       "Kastedilen tabanın yayılmasını sınırlamaktır.",
       "Yükü hafifletmek farklı önlem.",
       "Basınç aktarımı başka süreç.",
       "İç alan kaybı olası bedeldir; restraint anlamı değil."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What drawback of thicker walls does the author identify?",
      "options": [
       "They occupy interior space and use material",
       "They transfer less compression between upper blocks",
       "They require the dome to have more columns inside",
       "They remove the ability to support an outward force"
      ],
      "answer": 0,
      "evidence": "consume interior space and building material",
      "reasons": [
       "Kalınlık alan ve malzeme tüketir.",
       "Daha az basınç aktarımı verilmez.",
       "Daha çok iç sütun zorunluluğu yok.",
       "Dış kuvvete direnme yeteneği kalın duvarın yararıdır."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "Which statement best explains the apparent openness under a dome?",
      "options": [
       "Open space is achieved through support around the perimeter",
       "An absence of columns indicates an absence of support forces",
       "A dome’s upper weight cancels its push along the lower edge",
       "A ring can make the roof independent of its supporting structure"
      ],
      "answer": 0,
      "evidence": "depends on forces being redirected and contained around its perimeter",
      "reasons": [
       "Açık iç mekân çevredeki kuvvet kontrolüne bağlıdır.",
       "Sütun yokluğu destek kuvveti yokluğu değildir.",
       "Üst ağırlığın dış itişi iptal ettiği söylenmez.",
       "Halka destek sisteminin parçasıdır, bağımsızlaştırma değil."
      ]
     }
    ],
    "structure": "structural mechanism and alternative solutions"
   },
   {
    "title": "When Lingering Sound Helps",
    "topic": "Acoustics",
    "format": "Academic passage",
    "level": "İleri",
    "text": "After a sound source stops, reflected sound can remain audible in a room. This persistence, called reverberation, results from many reflections arriving too closely together to be heard as separate echoes. Its duration depends partly on how readily the surfaces absorb sound. A room with hard, exposed walls usually retains sound longer than a similar room containing substantial absorbing material.\n\nWhether that persistence is desirable depends on the activity. In some musical performances, reverberation blends successive sounds and gives a sustained impression. For speech, the same blending can allow one syllable to overlap the next, making words less distinct. A room praised for music may therefore create difficulties for a lecturer.\n\nAcoustic treatment must also account for occupancy. People and their clothing absorb sound, so a rehearsal in an empty hall may not predict conditions before a full audience. Movable curtains and other adjustable surfaces allow some halls to serve more than one purpose. The goal is not always to make reverberation as short as possible. Removing too much reflected sound can leave musicians without the support they expect. Designing for different activities requires controlling the amount and distribution of reflected energy rather than simply eliminating it.",
    "questions": [
     {
      "skill": "vocabulary",
      "prompt": "The word “persistence” refers to the sound’s",
      "options": [
       "continuation after the source becomes silent",
       "separation into distinct, repeated echoes",
       "strengthening caused by each new syllable",
       "absorption when a sound reaches the wall"
      ],
      "answer": 0,
      "evidence": "After a sound source stops, reflected sound can remain audible",
      "reasons": [
       "Kaynaktan sonra sesin sürmesidir.",
       "Ayrı yankılarla farkı belirtilmiştir.",
       "Yeni hecelerin sesi büyütmesi tanım değildir.",
       "Soğurma sürmeyi kısaltır; tanımı değil."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why might a hall suitable for music be difficult for lectures?",
      "options": [
       "Useful musical blending may blur successive syllables",
       "Speech clarity depends on extending the musical blending effect",
       "Sustained musical sound indicates that a hall absorbs speech well",
       "A hall’s suitability is fixed regardless of the performed activity"
      ],
      "answer": 0,
      "evidence": "one syllable to overlap the next",
      "reasons": [
       "Seslerin karışması hecelerin seçilmesini güçleştirebilir.",
       "Karışımı artırmak konuşma netliğini azaltabilir.",
       "Müzikal uzama konuşmanın iyi soğurulduğunu kanıtlamaz.",
       "Uygunluk etkinliğe bağlıdır."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Why can an empty rehearsal produce a misleading impression?",
      "options": [
       "Occupants add sound-absorbing surfaces",
       "Occupants make the walls more reflective",
       "Rehearsal removes the need for adjustable surfaces",
       "The source produces no reflections before listeners arrive"
      ],
      "answer": 0,
      "evidence": "People and their clothing absorb sound",
      "reasons": [
       "İnsanlar ve giysiler ek soğurma yaratır.",
       "Duvarın daha yansıtıcı olması açıklanmıyor.",
       "Ayarlanabilir yüzey ihtiyacı sürebilir.",
       "Boşken de yansıma vardır."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "What is the function of the discussion of movable curtains?",
      "options": [
       "To illustrate changing a hall’s acoustic conditions",
       "To show that empty halls need no sound treatment",
       "To make all activities share the shortest reverberation",
       "To argue that curtain position matters more than intended use"
      ],
      "answer": 0,
      "evidence": "adjustable surfaces allow some halls to serve more than one purpose",
      "reasons": [
       "Ayarlanabilir yüzeyler çok amaçlı kullanımı örnekler.",
       "Boş hâl de tasarımda hesaba katılır.",
       "En kısa süre evrensel hedef değildir.",
       "Perde ayarı kullanım amacına göre yapılır."
      ]
     },
     {
      "skill": "negative",
      "prompt": "Which design objective does the author explicitly reject as universal?",
      "options": [
       "Always minimizing reverberation time",
       "Allowing for sound absorption by people",
       "Adapting conditions to the intended activity",
       "Managing reflected sound with adjustable surfaces"
      ],
      "answer": 0,
      "evidence": "not always to make reverberation as short as possible",
      "reasons": [
       "Süreyi her koşulda en aza indirmek reddedilir.",
       "İnsanların etkisi dikkate alınır.",
       "Etkinliğe göre uyum savunulur.",
       "Ayarlanabilir yüzey örneği olumlu verilir."
      ]
     }
    ],
    "structure": "context-dependent evaluation and qualification"
   },
   {
    "title": "Cooling with a Windcatcher",
    "topic": "Environmental design",
    "format": "Academic passage",
    "level": "İleri",
    "text": "A windcatcher is a tower-like feature that can guide moving air into a building. Openings near its top meet air above the surrounding roofs, and internal passages direct that air downward. Depending on the arrangement, other passages may allow warm indoor air to leave. The system uses pressure differences and air movement rather than a motor-driven fan.\n\nIts performance depends on more than the height of the tower. Openings must relate to the direction of useful winds, and the air needs a route through the occupied spaces. A closed door can interrupt that route even when air enters the tower freely. Designers must therefore consider the tower and the building’s internal layout as parts of one ventilation system.\n\nSome designs combine airflow with evaporation by directing air over water or moist surfaces. Evaporation can cool the incoming air, but it also adds moisture and consumes water. Such a design is not equally suitable for every climate or every water supply. Nor does the presence of a traditional device mean that its users ignore changing conditions: shutters and openings may be adjusted as wind and weather vary. The windcatcher illustrates a broader principle of environmental design: a passive system can still require informed, active management.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What drives the airflow described in the first paragraph?",
      "options": [
       "Moving air and pressure differences",
       "A powered fan hidden above the roof",
       "Water flow rather than air pressure",
       "The height of the tower by itself"
      ],
      "answer": 0,
      "evidence": "uses pressure differences and air movement rather than a motor-driven fan",
      "reasons": [
       "Doğrudan belirtilen sürücüler hava ve basınçtır.",
       "Motorlu fan gerekmeyen yöntem anlatılır.",
       "Su bazı modellerde ek soğutma içindir.",
       "Yüksekliğin tek başına yeterli olmadığı vurgulanır."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why could an open tower fail to ventilate a particular room?",
      "options": [
       "An interior barrier can interrupt the through-route",
       "Any downward passage prevents warm air from leaving",
       "The tower must take air from below neighboring roofs",
       "All windows must remain closed for pressure to develop"
      ],
      "answer": 0,
      "evidence": "A closed door can interrupt that route",
      "reasons": [
       "İç kapı akış güzergâhını kesebilir.",
       "Bazı kanallar giriş bazıları çıkış sağlayabilir.",
       "Üst açıklıklar çatı seviyesinin üstünden alır.",
       "Bütün pencereler kapalı koşulu verilmez."
      ]
     },
     {
      "skill": "relation",
      "prompt": "What qualification does the evaporation example add?",
      "options": [
       "Cooling may add moisture and require scarce water",
       "Adding water removes the system’s climatic limitations",
       "Evaporation makes tower orientation unimportant",
       "Wet surfaces work only by stopping incoming airflow"
      ],
      "answer": 0,
      "evidence": "adds moisture and consumes water",
      "reasons": [
       "Ek soğutma nem ve su tüketimi getirir.",
       "Her iklime uygunluk sağlanmaz.",
       "Rüzgâr yönü yine önemli.",
       "Su üzerinden hareket eden hava kullanılır."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "Here, “passive” describes a system that",
      "options": [
       "Uses no powered fan for its basic airflow",
       "Operates without adjustments under changing weather",
       "Ventilates every room independently of doors",
       "Cools air without depending on outdoor conditions"
      ],
      "answer": 0,
      "evidence": "rather than a motor-driven fan",
      "reasons": [
       "Pasiflik temel akışta fan olmamasıyla ilgilidir.",
       "Kullanıcı ayarları mümkün ve yararlıdır.",
       "Kapılar akış yolunu etkiler.",
       "Dış koşullar verimi belirler."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "What does the final sentence emphasize?",
      "options": [
       "Passive operation can coexist with active management",
       "Traditional design works best when settings remain fixed",
       "A powered fan is needed before any user adjustment",
       "Managing airflow means replacing the original layout"
      ],
      "answer": 0,
      "evidence": "a passive system can still require informed, active management",
      "reasons": [
       "Kullanıcı ayarı pasif fiziksel işleyişi dışlamaz.",
       "Koşullara göre ayar yapılır.",
       "Ayar için fan gerekmez.",
       "Ayar mutlaka iç düzenin değiştirilmesi değildir."
      ]
     }
    ],
    "structure": "whole-system mechanism and conditional adaptation"
   }
  ]
 },
 {
  "number": 15,
  "topic": "Social connections, rules, and daily time",
  "words": [
   {
    "title": "A Shared Calendar",
    "topic": "Social organization",
    "level": "Orta",
    "intro": "Groups use shared calendars to coordinate activities across different schedules.",
    "body": "Visible entries reduce confusion because members can check dates before they agree to new commitments. However, a calendar helps only when people update it consistently. An outdated entry may be more misleading than no entry at all, since readers assume that displayed information remains valid. Some groups assign responsibility for each event to one person. Others allow several organizers to make changes, provided that the system clearly records who made the latest revision.",
    "notes": [
     "Entries: visible ile nitelenen çoğul özne.",
     "Confusion: reduce fiilinin nesnesi.",
     "Members: because yan cümlesinin öznesi.",
     "Check: can sonrasında yalın fiil.",
     "Before: zaman ilişkisini başlatır.",
     "Agree: they öznesinin fiili.",
     "New: commitments adının sıfatı.",
     "However: önceki yarara sınırlama getirir.",
     "Calendar: a ile tanıtılan tekil isim.",
     "Only: koşulu sınırlayan zarf."
    ]
   },
   {
    "title": "Public Benches",
    "topic": "Urban life",
    "level": "Orta",
    "intro": "A bench can support several kinds of social activity.",
    "body": "Nearby seats allow friends to talk while strangers may share space without starting any conversation. The arrangement affects whether people face one another or look toward a common view. Neither layout is best for every setting. Some visitors seek company, while others want a comfortable place to wait alone. Designers who observe only how many people sit may miss these differences. Understanding a seating area requires attention to how its users relate to one another.",
    "notes": [
     "Seats: nearby ile nitelenen çoğul özne.",
     "Friends: allow fiilinin nesnesi.",
     "Talk: to sonrasında yalın fiil.",
     "Strangers: while yan cümlesinin öznesi.",
     "Share: may sonrasında yalın fiil.",
     "Without: conversation yokluğunu başlatan edat.",
     "Any: olumsuz bağlamda conversation önündeki belirleyici.",
     "The: belirli arrangement adını tanıtır.",
     "Affects: tekil arrangement ile uyumlu fiil.",
     "People: whether yan cümlesinin öznesi."
    ]
   },
   {
    "title": "Passing Down Skills",
    "topic": "Social learning",
    "level": "Orta",
    "intro": "Practical skills often move between generations through shared activity.",
    "body": "Younger learners watch experienced workers and gradually attempt parts of the task under close supervision. Spoken explanations can clarify each decision, but some details become meaningful only when someone tries the movement. A teacher may therefore slow an action down or repeat it from another angle. Learning depends on opportunities to participate as well as opportunities to observe. Written instructions can preserve useful reminders, yet they do not necessarily replace the feedback provided during practice.",
    "notes": [
     "Learners: younger ile nitelenen çoğul özne.",
     "Experienced: workers adının sıfatı.",
     "And: iki yüklem grubunu bağlar.",
     "Attempt: learners öznesine bağlı fiil.",
     "Of: parts of the task kalıbı.",
     "Task: the ile belirli isim.",
     "Close: supervision adını niteleyen sıfat.",
     "Spoken: explanations adının sıfatı.",
     "Can: yeterlilik yardımcısı.",
     "Each: tekil decision önünde her bir kararı bildiren belirleyici."
    ]
   }
  ],
  "daily": [
   {
    "title": "Newspaper Delivery Offer",
    "topic": "Consumer services",
    "format": "Advertisement",
    "level": "Başlangıç",
    "text": "HILL STREET WEEKLY\nTry four Saturday editions for $6. Delivery starts on the first Saturday after your payment is processed. The trial does not renew automatically. Current subscribers cannot use the trial but may give it to someone at a different address. Digital access is included only during the four-week trial.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What happens when the four-week trial ends?",
      "options": [
       "It ends without an automatic renewal",
       "Another payment is collected automatically",
       "Digital access continues indefinitely",
       "The newspaper switches to weekday delivery"
      ],
      "answer": 0,
      "evidence": "The trial does not renew automatically.",
      "reasons": [
       "Deneme kendiliğinden uzamaz.",
       "Otomatik ödeme bildirilmiyor.",
       "Dijital erişim yalnız deneme süresince.",
       "Hafta içi teslim seçeneği yok."
      ]
     },
     {
      "skill": "inference",
      "prompt": "How could an existing subscriber use this offer?",
      "options": [
       "Purchase the trial for a person living elsewhere",
       "Apply it to the next four weeks of the current subscription",
       "Start a second trial at the same address",
       "Exchange the trial for permanent digital access"
      ],
      "answer": 0,
      "evidence": "give it to someone at a different address",
      "reasons": [
       "Başka adresteki birine hediye edebilir.",
       "Kendi aboneliğinde kullanamaz.",
       "Farklı adres şartı var.",
       "Kalıcı dijital erişim verilmez."
      ]
     }
    ]
   },
   {
    "title": "Museum Interview Scheduling",
    "topic": "Volunteering",
    "format": "Email",
    "level": "Orta",
    "text": "Dear applicants,\nThank you for volunteering for the oral-history project. Interviews will be assigned after training, not in the order that applications arrived. Please select one training session by Monday. You may attend online, but your first interview must take place at the museum with a supervisor present. Later interviews may be conducted elsewhere by agreement. We are collecting stories about everyday working life; professional historians are welcome, but previous research experience is not required.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "How are interview assignments scheduled?",
      "options": [
       "After volunteers complete training",
       "According to application arrival order",
       "Before the training choice deadline",
       "Only after a research qualification is checked"
      ],
      "answer": 0,
      "evidence": "Interviews will be assigned after training",
      "reasons": [
       "Atama eğitimden sonra yapılır.",
       "Başvuru sırası özellikle ölçüt değil.",
       "Pazartesi eğitim seçim tarihidir.",
       "Araştırma deneyimi zorunlu değil."
      ]
     },
     {
      "skill": "inference",
      "prompt": "A volunteer who attends online training must still",
      "options": [
       "come to the museum for the first interview",
       "conduct every interview through a video call",
       "find a historian to replace the supervisor",
       "submit a new application for in-person work"
      ],
      "answer": 0,
      "evidence": "your first interview must take place at the museum",
      "reasons": [
       "Çevrim içi eğitim ilk görüşmenin müzede olma şartını kaldırmaz.",
       "Sonraki yerler anlaşmaya bağlı.",
       "Süpervizör yerine tarihçi aranmaz.",
       "Yeni başvuru şartı yok."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the writer mention professional historians?",
      "options": [
       "To clarify that expertise is welcome but not an entry requirement",
       "To limit applications to experienced researchers",
       "To explain why online training has been canceled",
       "To announce that paid positions are available"
      ],
      "answer": 0,
      "evidence": "previous research experience is not required",
      "reasons": [
       "Uzmanlar katılabilir ama deneyim zorunlu değildir.",
       "Tam tersine deneyimsizler dışlanmıyor.",
       "Çevrim içi eğitim mümkün.",
       "Ücretli iş duyurusu değil."
      ]
     }
    ]
   },
   {
    "title": "Car-sharing Handover",
    "topic": "Transport",
    "format": "Text exchange",
    "level": "Başlangıç",
    "text": "Owen: I returned the shared car to space 12, but someone left a bicycle across the charging point.\nSana: Thanks. Leave the key in the normal box. I will move the bicycle before the next booking. Please add the low-battery warning to the vehicle log so the next driver sees it.\nOwen: Already added it.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "What has Owen already done?",
      "options": [
       "Recorded the battery warning",
       "Moved the bicycle",
       "Charged the car fully",
       "Given the key to the next driver"
      ],
      "answer": 0,
      "evidence": "Already added it.",
      "reasons": [
       "It önceki araç günlüğü uyarısına gönderme yapar.",
       "Bisikleti Sana taşıyacak.",
       "Tam şarj bilgisi yok.",
       "Anahtar kutuya bırakılmalı."
      ]
     },
     {
      "skill": "inference",
      "prompt": "What is the purpose of entering the warning in the log?",
      "options": [
       "To pass useful information to the following driver",
       "To cancel all future bookings for the car",
       "To explain who owns the obstructing bicycle",
       "To request a different key box"
      ],
      "answer": 0,
      "evidence": "so the next driver sees it",
      "reasons": [
       "Sonraki sürücü uyarıdan haberdar olur.",
       "İptal talebi yok.",
       "Bisiklet sahibi kayıtta sorulmuyor.",
       "Anahtar kutusu değişmiyor."
      ]
     }
    ]
   },
   {
    "title": "Catering Shift Instructions",
    "topic": "Workplace",
    "format": "Staff brief",
    "level": "Orta",
    "text": "Friday reception — service team\nServe water when guests arrive; keep the juice bottles sealed until the speeches finish. Guests wearing orange badges have requested meals without nuts. The labels on the serving trays identify ingredients, but they do not identify individual guests. If a guest’s badge is hidden, ask before serving rather than infer a preference from the tray they are standing beside. After the event, unopened drinks return to stock. Open bottles go to the staff kitchen, not back to the storeroom.",
    "questions": [
     {
      "skill": "detail",
      "prompt": "When should the juice bottles be opened?",
      "options": [
       "After the speeches",
       "As soon as guests arrive",
       "Only after every meal is served",
       "When a guest receives an orange badge"
      ],
      "answer": 0,
      "evidence": "until the speeches finish",
      "reasons": [
       "Konuşmalar bitene kadar kapalı tutulmalı.",
       "Gelişte su verilir.",
       "Yemeklerin bitmesi şartı yok.",
       "Turuncu rozet içecek zamanlamasıyla ilgili değil."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why is reading a nearby tray label insufficient to identify a guest’s meal preference?",
      "options": [
       "The label describes food ingredients rather than the person",
       "Every tray contains the same ingredients",
       "Orange badges list the full menu",
       "Guests must stand beside their assigned meals"
      ],
      "answer": 0,
      "evidence": "they do not identify individual guests",
      "reasons": [
       "Tepsi etiketi yiyeceği tanımlar, kişiyi değil.",
       "Tepsiler aynı içerikte denmez.",
       "Rozet tam menü listesi değil.",
       "Belirli tepsinin yanında durma kuralı yok."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Where should opened drinks go after the reception?",
      "options": [
       "To the staff kitchen",
       "Back into storeroom stock",
       "Onto the unused meal trays",
       "To arriving guests"
      ],
      "answer": 0,
      "evidence": "Open bottles go to the staff kitchen",
      "reasons": [
       "Açık şişeler personel mutfağına gider.",
       "Açılmamışlar stoğa döner.",
       "Tepsiye koyma talimatı yok.",
       "Etkinlik sonrası gelen misafire dağıtma yok."
      ]
     }
    ]
   }
  ],
  "academic": [
   {
    "title": "Information from Acquaintances",
    "topic": "Sociology",
    "format": "Academic passage",
    "level": "Orta",
    "text": "People often expect their closest friends to be their most useful sources of information. Close friends know their interests and may be especially willing to help. Yet a person’s acquaintances can sometimes provide information unavailable within the circle of close friends. The explanation concerns the structure of social connections rather than the strength of anyone’s good intentions.\n\nClose friends are likely to know many of the same people and encounter overlapping news. An acquaintance from a different workplace or activity may connect someone with a group that their close friends rarely enter. For a person seeking an unfamiliar opportunity, that connection can supply a bridge to information not already circulating nearby.\n\nThis does not make every weak relationship more valuable than every strong one. A useful lead may require follow-up advice, encouragement, or a trusted recommendation, which close relationships can provide. Nor does an acquaintance necessarily possess better information simply because the relationship is distant. The benefit arises when that person connects otherwise separated circles. Thinking about information flow therefore requires asking not only how well two people know each other, but also which additional people and experiences their connection makes accessible. Different relationships can perform complementary roles rather than compete for one universal ranking.",
    "questions": [
     {
      "skill": "main-idea",
      "prompt": "Which claim best represents the passage?",
      "options": [
       "Relationships can support information in complementary ways",
       "Weak relationships reliably provide better information than strong ones",
       "Strong relationships are useful only when no new lead is needed",
       "Information becomes new primarily through the effort to be helpful"
      ],
      "answer": 0,
      "evidence": "Different relationships can perform complementary roles",
      "reasons": [
       "Farklı bağlar yeni bilgi ve takip desteğinde tamamlayıcı olabilir.",
       "Evrensel zayıf bağ üstünlüğü reddedilir.",
       "Yakın ilişki yeni fırsatı destekleyebilir; yalnızlık koşulu yok.",
       "Yapısal erişim iyi niyetten ayrıdır."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Why may close friends have overlapping information?",
      "options": [
       "Their networks often include the same people",
       "Their desire to help makes every report identical",
       "They intentionally share only already familiar news",
       "They have fewer opportunities to communicate frequently"
      ],
      "answer": 0,
      "evidence": "know many of the same people",
      "reasons": [
       "Ortak tanıdıklar haberleri örtüştürebilir.",
       "İyi niyet aynı haberi zorunlu kılmaz.",
       "Bilinçli filtreleme söylenmiyor.",
       "Seyrek iletişim açıklaması verilmez."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Which acquaintance would best illustrate the proposed benefit?",
      "options": [
       "One who provides a link to a different social circle",
       "One who shares the usual circle but makes fewer visits",
       "One whose news duplicates what close friends reported",
       "One who offers greater distance without different contacts"
      ],
      "answer": 0,
      "evidence": "connects otherwise separated circles",
      "reasons": [
       "Ayrı çevreye köprü kurmak yeni erişim yaratır.",
       "Seyrek görüşmek tek başına yeterli değil.",
       "Tekrar haber bu yararı vermez.",
       "Uzaklık, farklı erişim olmadan yeterli değildir."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the passage mention encouragement and recommendations?",
      "options": [
       "To show how close ties can help turn a lead into action",
       "To show why a new lead is less useful than familiar news",
       "To suggest that distant ties cannot provide any trusted advice",
       "To make willingness to help the only explanation for new information"
      ],
      "answer": 0,
      "evidence": "follow-up advice, encouragement, or a trusted recommendation",
      "reasons": [
       "Yakın bağ desteği yeni bilginin kullanılmasını tamamlayabilir.",
       "Yeni bilgi değersizleştirilmez.",
       "Uzak bağın hiç güvenilir tavsiye veremeyeceği iddiası yok.",
       "Tek açıklama iyi niyet değil, ağ yapısıdır."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "The word “circulating” most nearly means",
      "options": [
       "being passed among people",
       "being made more trustworthy",
       "being selected by close friends",
       "being discovered for the first time"
      ],
      "answer": 0,
      "evidence": "information not already circulating nearby",
      "reasons": [
       "Bilginin insanlar arasında dolaşmasıdır.",
       "Güvenilirliğin artması anlamı değil.",
       "Yakınların seçimine indirgenmez.",
       "İlk keşif değil aktarım anlatılır."
      ]
     }
    ],
    "structure": "network mechanism and complementary functions"
   },
   {
    "title": "Rules for a Shared Resource",
    "topic": "Social organization",
    "format": "Academic passage",
    "level": "İleri",
    "text": "A resource used by several households can be damaged when each user takes as much as possible without considering future availability. It does not follow, however, that shared use always produces this outcome. The way people organize access can change the incentives they face.\n\nConsider a small irrigation channel maintained by the farmers who use it. If the amount of work required from each household bears no relation to the water it receives, some users may regard the arrangement as unfair. Rules connecting contributions and benefits can make cooperation easier to sustain. Clear limits also help users distinguish an agreed share from excessive use.\n\nMonitoring matters, but it need not mean constant inspection by distant officials. People who use the channel regularly may notice changes that an occasional visitor would miss. A procedure for resolving disagreements can prevent minor disputes from becoming reasons to abandon the arrangement. These features work together; a strict penalty is of limited value if the basic rule is unclear or if users have no practical way to question a mistaken accusation. Successful organization therefore depends on more than choosing between complete freedom and centralized control. It requires rules that people can understand, observe, and regard as applicable to their own circumstances.",
    "questions": [
     {
      "skill": "relation",
      "prompt": "How does the irrigation example develop the opening claim?",
      "options": [
       "It links cooperation to the design of access rules",
       "It makes the shared resource’s failure independent of rules",
       "It explains why equal labor always means fair water access",
       "It contrasts local work with the absence of local knowledge"
      ],
      "answer": 0,
      "evidence": "Rules connecting contributions and benefits can make cooperation easier",
      "reasons": [
       "Erişim ve katkı kuralları teşvikleri etkiler.",
       "Kural düzenlemesi sonuçları değiştirebilir.",
       "Eşit emek değil katkı-yarar ilişkisi önemlidir.",
       "Yerel kullanıcı bilgisi yararlı gösterilir."
      ]
     },
     {
      "skill": "inference",
      "prompt": "Why might users object when work requirements are unrelated to water received?",
      "options": [
       "Work and benefits may appear unfairly disconnected",
       "Shared users cannot observe one another’s access",
       "Equal work necessarily gives every household equal water",
       "A written limit makes any distribution seem acceptable"
      ],
      "answer": 0,
      "evidence": "regard the arrangement as unfair",
      "reasons": [
       "Katkıyla alınan su arasındaki kopukluk adalet sorununa yol açabilir.",
       "Gözlem yapamama şartı yok.",
       "Emek-suya eşitlik garantisi verilmez.",
       "Yazılı sınır tek başına kabulü sağlamaz."
      ]
     },
     {
      "skill": "detail",
      "prompt": "What advantage can regular users have over occasional inspectors?",
      "options": [
       "Frequent contact can reveal otherwise missed changes",
       "Regular use removes the need for clear shared limits",
       "Personal knowledge makes disputed accusations reliable",
       "Receiving water exempts them from maintenance rules"
      ],
      "answer": 0,
      "evidence": "notice changes that an occasional visitor would miss",
      "reasons": [
       "Sık kullanım değişikliği fark etmeye yardım eder.",
       "Sınırların açıklığı yine gereklidir.",
       "Hatalı suçlama ihtimali sürer.",
       "Bakım katkısından muafiyet verilmez."
      ]
     },
     {
      "skill": "purpose",
      "prompt": "Why does the author discuss a mistaken accusation?",
      "options": [
       "To show the value of a practical dispute process",
       "To show that clear rules eliminate mistaken monitoring",
       "To argue that stronger penalties resolve every dispute",
       "To make distant inspectors necessary whenever users disagree"
      ],
      "answer": 0,
      "evidence": "no practical way to question a mistaken accusation",
      "reasons": [
       "İtiraz ve çözüm süreci işbirliğini korur.",
       "Açık kurallar hata olasılığını tamamen yok etmez.",
       "Sert ceza tek başına yetmez.",
       "Her anlaşmazlıkta uzak denetçi zorunlu değil."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "What is the author’s overall argument?",
      "options": [
       "Cooperation depends on workable, locally applicable rules",
       "Stricter punishment substitutes for clear contribution rules",
       "Shared resources succeed only under constant outside inspection",
       "Choosing centralized control settles the main organizational questions"
      ],
      "answer": 0,
      "evidence": "more than choosing between complete freedom and centralized control",
      "reasons": [
       "Anlaşılır, izlenebilir ve koşullara uygun kurallar gerekir.",
       "Ceza belirsiz temel kuralı telafi etmez.",
       "Yerel izleme mümkün görülür.",
       "Merkezi-serbest ikiliği tek başına yeterli değildir."
      ]
     }
    ],
    "structure": "conditional institutions and interacting requirements"
   },
   {
    "title": "A Commute as Part of a Day",
    "topic": "Urban sociology",
    "format": "Academic passage",
    "level": "İleri",
    "text": "A journey to work is often evaluated by counting the minutes spent traveling. That measure is useful, but it can overlook how a trip fits into the rest of a person’s day. Two routes of equal duration may create different possibilities for completing other necessary activities.\n\nA direct bus, for example, may reach the workplace quickly but bypass the school where a parent must leave a child. A somewhat slower route passing the school can combine two obligations within one journey. Comparing only the time from home to work would classify the second route as worse, even if it reduces the total travel required during the day.\n\nReliability adds another dimension. A traveler with a fixed starting time may leave early to allow for uncertain delays. Reducing that uncertainty can free time without changing the average length of the ride. The benefit comes from needing a smaller buffer, not necessarily from moving faster.\n\nThese examples do not make journey duration irrelevant. They show why the unit of comparison matters. A transport improvement that looks modest when measured as a single trip may be important when considered as part of a chain of activities. Understanding accessibility requires attention to destinations, schedules, and connections among tasks, as well as speed.",
    "questions": [
     {
      "skill": "purpose",
      "prompt": "What does the school example demonstrate?",
      "options": [
       "A combined journey can save time across the whole day",
       "The fastest home-to-work trip minimizes all daily travel",
       "School access affects convenience but never total travel",
       "Combining obligations matters only when routes have equal duration"
      ],
      "answer": 0,
      "evidence": "combine two obligations within one journey",
      "reasons": [
       "Birleşik görevler daha yavaş tek yolculukla daha az toplam yol sağlayabilir.",
       "Hızlı iş rotası okul görevini atlayabilir.",
       "Toplam günlük yolculuğu etkileyebilir.",
       "Eşit süre koşulu yok."
      ]
     },
     {
      "skill": "inference",
      "prompt": "How can greater reliability save a traveler time without shortening the average ride?",
      "options": [
       "It reduces the extra allowance for possible delays",
       "It reduces the required length of the working day",
       "It makes the fastest observed trip the new average",
       "It lets the traveler disregard a fixed starting time"
      ],
      "answer": 0,
      "evidence": "needing a smaller buffer",
      "reasons": [
       "Daha küçük güvenlik payı zaman kazandırır.",
       "Çalışma günü kısalmıyor.",
       "Ortalama süre değişmeden yarar anlatılır.",
       "Sabit saat dikkate alınmaya devam edilir."
      ]
     },
     {
      "skill": "vocabulary",
      "prompt": "In this context, “buffer” refers to",
      "options": [
       "time set aside against uncertain delays",
       "the typical time actually spent on the bus",
       "the time needed to change between buses",
       "the interval available after arriving late"
      ],
      "answer": 0,
      "evidence": "leave early to allow for uncertain delays",
      "reasons": [
       "Gecikmeye karşı önceden ayrılan paydır.",
       "Ortalama biniş süresiyle aynı değil.",
       "Aktarma süresi özel anlamı değil.",
       "Geç kaldıktan sonraki boşluk değil."
      ]
     },
     {
      "skill": "detail",
      "prompt": "Which factor is presented as relevant in addition to speed?",
      "options": [
       "Connections among destinations, tasks, and schedules",
       "The length of the work trip considered by itself",
       "The average ride time without its variability",
       "The quickest route without its other destinations"
      ],
      "answer": 0,
      "evidence": "destinations, schedules, and connections among tasks",
      "reasons": [
       "Günlük görev ve saat bağlantıları ek ölçüttür.",
       "Tek yolculuğa indirgeme eleştirilir.",
       "Değişkenliğin de hesaba katılması gerekir.",
       "Diğer varışları dışlamak örnekteki sorundur."
      ]
     },
     {
      "skill": "main-idea",
      "prompt": "Which conclusion follows from the passage?",
      "options": [
       "Connected activities help explain transport access",
       "Trip duration matters only when every other factor is equal",
       "Combining activities makes journey speed irrelevant",
       "Saving ride time provides identical daily benefits to all users"
      ],
      "answer": 0,
      "evidence": "They show why the unit of comparison matters.",
      "reasons": [
       "Erişim günlük etkinlik zinciriyle birlikte anlaşılır.",
       "Süre tamamen koşullu tek ölçüt yapılmaz; yararlı olduğu söylenir.",
       "Hız önemsiz ilan edilmez.",
       "Bağlam kişiden kişiye değişebilir."
      ]
     }
    ],
    "structure": "measurement framing and hidden time costs"
   }
  ]
 }
];
