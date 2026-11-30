export const dailySets = [
  {
    "id": "daily-quiet-floor",
    "task": "daily-life",
    "title": "A Quieter Floor",
    "topic": "Notice",
    "format": "Notice",
    "level": "Başlangıç",
    "text": "From Monday, calls and online meetings are not allowed on the library's second floor. Headphones may be used for recorded audio. For live conversations, please use the booths beside the ground-floor entrance. Booths can be reserved at the information desk.",
    "questions": [
      {
        "skill": "purpose",
        "prompt": "What is the main purpose of the notice?",
        "options": [
          "To introduce new library opening hours",
          "To explain where different activities are permitted",
          "To ask users to stop bringing headphones",
          "To announce that the second floor is closed"
        ],
        "answer": 1,
        "evidence": "For live conversations, please use the booths beside the ground-floor entrance.",
        "reasons": [
          "Saatler verilmedi.",
          "Kayıt dinleme ve canlı konuşma için farklı alanlar gösteriliyor.",
          "Kulaklıkla kayıt dinlemeye izin veriliyor.",
          "İkinci kat kapanmıyor; konuşma kuralı değişiyor."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What may a visitor do on the second floor?",
        "options": [
          "Join a video meeting with headphones",
          "Make a short phone call",
          "Listen to a recorded lecture with headphones",
          "Reserve a booth at the entrance"
        ],
        "answer": 2,
        "evidence": "Headphones may be used for recorded audio.",
        "reasons": [
          "Kulaklık olsa da canlı toplantı yasak.",
          "Kısa görüşmeler için istisna yok.",
          "Recorded audio, kaydedilmiş ders sesini kapsar.",
          "Rezervasyon bilgi masasında; ikinci kat etkinliği olarak verilmedi."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-tool-return",
    "task": "daily-life",
    "title": "Returning a Borrowed Tool",
    "topic": "Email",
    "format": "Email",
    "level": "Başlangıç",
    "text": "Hi Lena,\nYou can return the soil tester any time before Friday's 4 p.m. workshop. If I am teaching, leave it in the labeled box outside my office rather than at reception. Please keep its batteries inside; the next group will need them.\nThanks,\nOmar",
    "questions": [
      {
        "skill": "detail",
        "prompt": "Where should Lena leave the tester if Omar is teaching?",
        "options": [
          "In the box outside his office",
          "At the reception desk",
          "In the workshop room",
          "Inside his classroom"
        ],
        "answer": 0,
        "evidence": "leave it in the labeled box outside my office rather than at reception.",
        "reasons": [
          "Ders veriyorsa dışarıdaki kutu kullanılacak.",
          "Rather than resepsiyonu dışlar.",
          "Atölye odası söylenmedi.",
          "Sınıfa girmesi istenmiyor."
        ]
      },
      {
        "skill": "inference",
        "prompt": "Why should Lena keep the batteries inside?",
        "options": [
          "Omar wants to test them at reception",
          "The batteries were borrowed separately",
          "The tester cannot be stored without them",
          "Another group will use the tester soon"
        ],
        "answer": 3,
        "evidence": "the next group will need them.",
        "reasons": [
          "Pil testi yok.",
          "Ayrı ödünç alındıkları söylenmedi.",
          "Saklama değil kullanım ihtiyacı gerekçe.",
          "Sonraki grubun ihtiyacı yakındaki yeni kullanımı destekler."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-bus-stop",
    "task": "daily-life",
    "title": "A Temporary Stop",
    "topic": "Transit notice",
    "format": "Transit notice",
    "level": "Başlangıç",
    "text": "Route 8 will skip Market Square on Saturday because of a street fair. Passengers should board at River Street, two blocks east. All other stops and departure times remain unchanged. Normal service at Market Square resumes on Sunday morning.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "What should a Route 8 passenger do on Saturday?",
        "options": [
          "Wait for a later bus at Market Square",
          "Walk to River Street",
          "Take a bus two hours earlier",
          "Board at a street fair entrance"
        ],
        "answer": 1,
        "evidence": "Passengers should board at River Street, two blocks east.",
        "reasons": [
          "Market Square o gün kullanılmıyor.",
          "Alternatif biniş noktası River Street.",
          "Saatler değişmiyor.",
          "Fuar girişleri durak değil."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What is indicated about the change?",
        "options": [
          "It affects all stops",
          "It will last several weeks",
          "It is limited to one day",
          "It is caused by low demand"
        ],
        "answer": 2,
        "evidence": "Normal service at Market Square resumes on Sunday morning.",
        "reasons": [
          "Diğer duraklar aynı.",
          "Normal hizmet pazar dönüyor.",
          "Cumartesi değişikliği pazar sabahı sona eriyor.",
          "Neden sokak fuarı."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-photo-walk",
    "task": "daily-life",
    "title": "The Photo Walk",
    "topic": "Social post",
    "format": "Social post",
    "level": "Başlangıç",
    "text": "Our riverside photo walk starts at the north gate at 9 a.m. Bring any camera, including a phone. We will walk even if it is cloudy, but heavy rain will move the session indoors to the visitor center. No booking is required.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "Which item is acceptable for the walk?",
        "options": [
          "A phone with a camera",
          "Only a professional camera",
          "A printed reservation",
          "A visitor-center membership card"
        ],
        "answer": 0,
        "evidence": "Bring any camera, including a phone.",
        "reasons": [
          "Telefon açıkça kabul ediliyor.",
          "Profesyonel cihaz zorunlu değil.",
          "Rezervasyon gerekmiyor.",
          "Üyelik şartı yok."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What will happen in heavy rain?",
        "options": [
          "The walk will start later",
          "Only phone users may attend",
          "The session will be canceled",
          "The activity will take place inside"
        ],
        "answer": 3,
        "evidence": "heavy rain will move the session indoors to the visitor center.",
        "reasons": [
          "Saat değişmiyor.",
          "Cihaz türüyle ilgili koşul yok.",
          "İptal değil mekân değişikliği.",
          "Indoors kapalı alanı belirtir."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-printing",
    "task": "daily-life",
    "title": "Poster Printing",
    "topic": "Service page",
    "format": "Service page",
    "level": "Orta",
    "text": "Research posters submitted by noon on Tuesday will be ready for collection after 3 p.m. Wednesday. Later submissions join the following week's queue. Upload a PDF at its final print size; staff will not resize files. Payment is due when you collect the poster, not when you upload it.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "When can a poster submitted at 11 a.m. Tuesday be collected?",
        "options": [
          "Tuesday afternoon",
          "Wednesday before noon",
          "Wednesday after 3 p.m.",
          "Only the following week"
        ],
        "answer": 2,
        "evidence": "will be ready for collection after 3 p.m. Wednesday.",
        "reasons": [
          "Aynı gün değil.",
          "Öğleden önce hazır değil.",
          "Son tarihten önce gönderildi; çarşamba 15.00 sonrası.",
          "Sonraki hafta yalnızca geç başvurular için."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What must be done before uploading?",
        "options": [
          "Pay the printing fee",
          "Set the final print dimensions",
          "Ask staff to resize the file",
          "Collect a paper form"
        ],
        "answer": 1,
        "evidence": "Upload a PDF at its final print size; staff will not resize files.",
        "reasons": [
          "Ödeme teslim alırken.",
          "Dosya son baskı ölçülerinde olmalı.",
          "Personel yeniden boyutlandırmıyor.",
          "Kâğıt form şartı yok."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-rehearsal",
    "task": "daily-life",
    "title": "A Change of Rehearsal Room",
    "topic": "Text chain",
    "format": "Text chain",
    "level": "Orta",
    "text": "Maya: The main hall is occupied tonight. Can we use Studio B?\nJon: Only until 7. Another group has it after that.\nMaya: Then let's meet at 5:30 instead of 6. Same music, shorter break.\nJon: I'll tell the others. No need to bring chairs; there are enough in the studio.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "Why does Maya suggest meeting earlier?",
        "options": [
          "To finish before another group needs the studio",
          "To take a longer break",
          "To prepare the main hall",
          "To help carry chairs"
        ],
        "answer": 0,
        "evidence": "Only until 7. Another group has it after that.",
        "reasons": [
          "Stüdyo 19.00'da başka gruba geçiyor.",
          "Daha kısa mola öneriliyor.",
          "Ana salon dolu; hazırlık görevi yok.",
          "Sandalye getirmek gerekmiyor."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What will Jon most likely do next?",
        "options": [
          "Book the main hall",
          "Choose different music",
          "Cancel the other booking",
          "Inform the others about the arrangements"
        ],
        "answer": 3,
        "evidence": "I'll tell the others.",
        "reasons": [
          "Yeni rezervasyon sözü yok.",
          "Same music deniyor.",
          "Diğer rezervasyon korunuyor.",
          "Yeni yer ve saati diğerlerine iletecek."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-repair-cafe",
    "task": "daily-life",
    "title": "At the Repair Cafe",
    "topic": "Event listing",
    "format": "Event listing",
    "level": "Orta",
    "text": "Bring a broken small appliance to Saturday's repair cafe. Volunteers will help you diagnose the problem and attempt a repair with you. Replacement parts are not supplied. If your item needs a part, volunteers can identify it so you can order it later. Please stay with your item throughout the session.",
    "questions": [
      {
        "skill": "purpose",
        "prompt": "What does the event offer?",
        "options": [
          "Free replacement appliances",
          "Help examining and repairing an item",
          "Immediate ordering of parts",
          "Repairs while owners are away"
        ],
        "answer": 1,
        "evidence": "Volunteers will help you diagnose the problem and attempt a repair with you.",
        "reasons": [
          "Yeni cihaz sağlanmıyor.",
          "Birlikte teşhis ve tamir denemesi var.",
          "Parçayı ziyaretçi sonra sipariş edebilir.",
          "Sahibinin kalması isteniyor."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What should a visitor expect if a new part is needed?",
        "options": [
          "A free part from volunteers",
          "A replacement appliance",
          "The repair may not be finished that day",
          "The item must stay overnight"
        ],
        "answer": 2,
        "evidence": "Replacement parts are not supplied.",
        "reasons": [
          "Parça sağlanmıyor.",
          "Cihaz değişimi yok.",
          "Gerekli parça yoksa tamir sonradan tamamlanabilir.",
          "Gece bırakma talimatı yok."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-course-credit",
    "task": "daily-life",
    "title": "A Workshop Credit",
    "topic": "Email",
    "format": "Email",
    "level": "Orta",
    "text": "Dear Tomas,\nYour fieldwork workshop counts toward the practical-skills requirement, but it does not replace the safety briefing. You may attend any briefing this month; there is no need to choose the one run by your own department. Please send me the attendance confirmation before your first field visit.\nBest,\nDr. Vale",
    "questions": [
      {
        "skill": "detail",
        "prompt": "What does Tomas still need to complete?",
        "options": [
          "A second fieldwork workshop",
          "A visit to his department office",
          "The safety briefing",
          "A new skills application"
        ],
        "answer": 2,
        "evidence": "it does not replace the safety briefing.",
        "reasons": [
          "İkinci atölye yok.",
          "Ofis ziyareti yok.",
          "Atölye güvenlik bilgilendirmesinin yerine geçmiyor.",
          "Yeni başvuru istenmiyor."
        ]
      },
      {
        "skill": "detail",
        "prompt": "Which briefing may Tomas attend?",
        "options": [
          "Any briefing offered this month",
          "Only one in his own department",
          "One after the first field visit",
          "Only one led by Dr. Vale"
        ],
        "answer": 0,
        "evidence": "You may attend any briefing this month;",
        "reasons": [
          "Bu ay içindeki herhangi bir bilgilendirme uygun.",
          "Kendi bölümü şartı özellikle kaldırılmış.",
          "Katılım kanıtı ilk ziyaretten önce isteniyor.",
          "Eğitmenin Dr. Vale olması gerekmiyor."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-seed-order",
    "task": "daily-life",
    "title": "Ordering for the Garden",
    "topic": "Email",
    "format": "Email",
    "level": "Orta",
    "text": "Subject: Spring seed order\nHi team,\nWe can receive the group discount only if our combined order reaches 40 packets. We currently have requests for 34. Please add your choices to the shared sheet by Thursday at noon, but do not pay yet. I will confirm the total and each person's share that afternoon. If we remain below 40, I will ask whether everyone still wants to order at the regular price before placing anything. Delivery will be to the community shed, where orders can be collected the following Saturday. Please mark any item you would prefer to skip if the discount is unavailable.\nNadia",
    "questions": [
      {
        "skill": "purpose",
        "prompt": "Why did Nadia send this email?",
        "options": [
          "To announce a delivery",
          "To coordinate a shared purchase",
          "To request payment immediately",
          "To cancel the discount permanently"
        ],
        "answer": 1,
        "evidence": "Please add your choices to the shared sheet by Thursday at noon, but do not pay yet.",
        "reasons": [
          "Sipariş henüz verilmedi.",
          "Tercihler, eşik ve sonraki kararlar düzenleniyor.",
          "Şimdi ödeme yapılmaması isteniyor.",
          "Eşik tutarsa indirim hâlâ mümkün."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What will Nadia do if the total stays below 40?",
        "options": [
          "Order the missing packets herself",
          "Remove expensive items automatically",
          "Ask the group before ordering at regular prices",
          "Move the deadline to Saturday"
        ],
        "answer": 2,
        "evidence": "I will ask whether everyone still wants to order at the regular price before placing anything.",
        "reasons": [
          "Eksik sayıyı tamamlayacağı söylenmedi.",
          "Otomatik silme yok.",
          "Normal fiyatla satın almadan önce soracak.",
          "Cumartesi teslim alma günü."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What is true of the current requests?",
        "options": [
          "Six more packets are needed for the discount",
          "Everyone has already paid",
          "The supplier has reserved 34 packets",
          "They must be collected on Thursday"
        ],
        "answer": 0,
        "evidence": "our combined order reaches 40 packets. We currently have requests for 34.",
        "reasons": [
          "40 − 34 = 6 ek paket gerekli.",
          "Ödeme ertelendi.",
          "Rezervasyon bilgisi yok.",
          "Teslim alma sonraki cumartesi."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-lab-booking",
    "task": "daily-life",
    "title": "Booking the Observation Lab",
    "topic": "Notice",
    "format": "Notice",
    "level": "Orta",
    "text": "From next month, student groups may reserve the lab for up to two hours per day. A trained supervisor must be present throughout the booking. Reservations open seven days in advance and close at 5 p.m. on the previous working day. For a Monday visit, submit the request by Friday at 5 p.m. Please include the supervisor's name; incomplete requests will be returned rather than held in the queue. Equipment training sessions take priority over ordinary bookings. If a confirmed reservation must be moved for training, staff will contact the group and offer another available slot. Walk-in use is not permitted.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "What must every request include?",
        "options": [
          "A payment receipt",
          "The supervisor's name",
          "An equipment purchase order",
          "A booking longer than two hours"
        ],
        "answer": 1,
        "evidence": "Please include the supervisor's name;",
        "reasons": [
          "Ödeme koşulu yok.",
          "Gözetmenin adı zorunlu.",
          "Satın alma belgesi yok.",
          "İki saat üst sınır."
        ]
      },
      {
        "skill": "detail",
        "prompt": "When must a Monday booking request be submitted?",
        "options": [
          "On Monday morning",
          "On Saturday afternoon",
          "By 5 p.m. Friday",
          "At the time of arrival"
        ],
        "answer": 2,
        "evidence": "For a Monday visit, submit the request by Friday at 5 p.m.",
        "reasons": [
          "Pazartesi geç olur.",
          "Önceki iş günü cuma.",
          "Cuma 17.00 son tarih.",
          "Randevusuz kullanım yasak."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What may happen to a confirmed ordinary booking?",
        "options": [
          "It is automatically extended",
          "It takes priority over training",
          "It is canceled if the group has visited before",
          "It can be moved to make room for training"
        ],
        "answer": 3,
        "evidence": "If a confirmed reservation must be moved for training, staff will contact the group",
        "reasons": [
          "Uzatma sözü yok.",
          "Eğitim daha öncelikli.",
          "Geçmiş kullanıma bağlı kural yok.",
          "Eğitim nedeniyle onaylı rezervasyon da taşınabilir."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-exhibition-team",
    "task": "daily-life",
    "title": "Planning an Exhibition",
    "topic": "Text chain",
    "format": "Text chain",
    "level": "Orta",
    "text": "Eli: The display boards arrive Thursday. Can we install the photos that evening?\nRuth: The gallery manager wants the wall paint to dry for a full day first. Painting finishes Thursday morning.\nEli: Friday afternoon, then. I'll bring the numbered photo list.\nSam: Great. I can mount the labels, but I have to leave by 5. Could someone bring a second ladder? The gallery has only one.\nRuth: I can borrow one from the workshop. Let's check the photo order before attaching anything; moving a mounted print would damage its backing.\nEli: Agreed. We'll start with the list, not the adhesive.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "Why is installation planned for Friday?",
        "options": [
          "The photos need approval",
          "The paint needs a full day to dry",
          "The boards arrive on Friday",
          "Sam can print labels only on Friday"
        ],
        "answer": 1,
        "evidence": "The gallery manager wants the wall paint to dry for a full day first.",
        "reasons": [
          "Fotoğraf onayı beklenmiyor.",
          "Perşembe sabahından sonra tam gün beklenmeli.",
          "Panolar perşembe geliyor.",
          "Sam'in baskı takvimi verilmedi."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What does Ruth offer to do?",
        "options": [
          "Print the list",
          "Supply adhesive",
          "Borrow another ladder",
          "Mount all labels after 5"
        ],
        "answer": 2,
        "evidence": "I can borrow one from the workshop.",
        "reasons": [
          "Listeyi Eli getirecek.",
          "Yapıştırıcı sözü yok.",
          "One önceki second ladder ifadesine gider.",
          "Saat 5 sonrası çalışma sözü yok."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What does Eli mean by \"the list, not the adhesive\"?",
        "options": [
          "Check placement before fixing the photos",
          "Display a list instead of photographs",
          "Cancel the adhesive order",
          "Attach labels before the paint dries"
        ],
        "answer": 0,
        "evidence": "Let's check the photo order before attaching anything; moving a mounted print would damage its backing.",
        "reasons": [
          "Sonradan sökmek zarar vereceği için önce yerleşim kontrolü.",
          "Fotoğraflar sergilenecek.",
          "Sipariş iptali yok.",
          "Kuruma beklenecek."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-ferry-policy",
    "task": "daily-life",
    "title": "A Flexible Ferry Ticket",
    "topic": "Ticket information",
    "format": "Ticket information",
    "level": "Orta",
    "text": "Flexible day-return tickets are valid on any outward sailing on the date printed, provided space is available. Return travel must be completed the same day. A ticket does not reserve a place on a specific sailing. Travelers taking bicycles must book a bicycle space separately, even when they hold a flexible passenger ticket. If strong winds stop the service before a passenger's outward trip, the unused ticket can be refunded. If a traveler chooses not to travel while services are operating, the ticket is not refundable. Staff can change the travel date once, without a fee, if the request is made before 6 p.m. on the previous day.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "What must a cyclist do separately?",
        "options": [
          "Reserve a space for the bicycle",
          "Buy a second passenger ticket",
          "Return on the first sailing",
          "Pay a date-change fee"
        ],
        "answer": 0,
        "evidence": "Travelers taking bicycles must book a bicycle space separately",
        "reasons": [
          "Bisiklet yeri ayrı ayrılmalı.",
          "İkinci yolcu bileti gerekmiyor.",
          "İlk sefer şartı yok.",
          "Zamanında tek değişiklik ücretsiz."
        ]
      },
      {
        "skill": "detail",
        "prompt": "Which situation qualifies for a refund?",
        "options": [
          "Choosing to stay home while ferries run",
          "Finding no bicycle space on a preferred sailing",
          "Wind stopping service before the outward trip",
          "Missing the last return sailing"
        ],
        "answer": 2,
        "evidence": "If strong winds stop the service before a passenger's outward trip, the unused ticket can be refunded.",
        "reasons": [
          "Hizmet sürerken vazgeçmek iade sağlamaz.",
          "Tercih edilen seferde yer yokluğu için iade sözü yok.",
          "Açıkça belirtilen iade koşulu bu.",
          "Dönüşü kaçırma için iade yok."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What is true for a ticket holder?",
        "options": [
          "A place is guaranteed on every sailing",
          "A full sailing may require choosing another departure",
          "Return travel can be the next morning",
          "The date can be changed repeatedly for free"
        ],
        "answer": 1,
        "evidence": "A ticket does not reserve a place on a specific sailing.",
        "reasons": [
          "Yer garantisi yok.",
          "Yer uygunluğuna bağlı bilet belirli seferi garanti etmez.",
          "Aynı gün dönülmeli.",
          "Yalnızca bir değişiklik ücretsiz."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-artist-call",
    "task": "daily-life",
    "title": "Applications for a Shared Studio",
    "topic": "Web announcement",
    "format": "Web announcement",
    "level": "İleri",
    "text": "The Junction Studio invites applications from local artists for three six-month workspaces. Applicants should submit five recent images and a short statement about how they would use a shared studio. Previous exhibition experience is welcome but not required. The selection panel will consider the work and the proposed use of the space, rather than the number of exhibitions listed. Successful applicants must attend one open-studio afternoon each month, when visitors can discuss work in progress. The studio is not suitable for processes that produce heavy dust or strong fumes. Applications close on May 8. Selected artists will be notified privately before their names are posted on the studio website on May 22.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "What must selected artists attend?",
        "options": [
          "A weekly gallery exhibition",
          "A monthly afternoon with visitors",
          "An outdoor dust-producing workshop",
          "A course before applying"
        ],
        "answer": 1,
        "evidence": "Successful applicants must attend one open-studio afternoon each month",
        "reasons": [
          "Haftalık sergi şartı yok.",
          "Ayda bir açık stüdyo buluşması zorunlu.",
          "Tozlu süreçlere uygun değil.",
          "Ön kurs yok."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What is true of an artist with no exhibition history?",
        "options": [
          "They must wait six months",
          "They must submit extra images",
          "They can still be considered",
          "They receive automatic priority"
        ],
        "answer": 2,
        "evidence": "Previous exhibition experience is welcome but not required.",
        "reasons": [
          "Bekleme süresi yok.",
          "Herkes beş görsel sunuyor.",
          "Sergi deneyimi zorunlu değil.",
          "Deneyimsizlere öncelik yok."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What happens before names appear online?",
        "options": [
          "Applicants vote",
          "The deadline is extended",
          "A public exhibition opens",
          "Selected artists are contacted directly"
        ],
        "answer": 3,
        "evidence": "Selected artists will be notified privately before their names are posted",
        "reasons": [
          "Panel seçiyor.",
          "Uzatma yok.",
          "Önce sergi şartı yok.",
          "Önce özel bildirim yapılacak."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-reading-group",
    "task": "daily-life",
    "title": "A New Reading Group Format",
    "topic": "Email",
    "format": "Email",
    "level": "İleri",
    "text": "Dear members,\nSeveral people have found it difficult to finish a whole book between meetings. Starting next month, we will discuss two selected chapters instead. Members are still welcome to read the rest, but the discussion will not assume they have done so. I will post the chapter list ten days before each meeting. Please suggest titles by replying to this message; do not buy a book until the list is confirmed. The library will reserve a few copies, though it cannot guarantee one for every member. Our meeting time stays the same. We will try this arrangement for three meetings and then ask for feedback before deciding whether to continue.\nHelen",
    "questions": [
      {
        "skill": "purpose",
        "prompt": "What is Helen's main purpose?",
        "options": [
          "To describe a trial change in reading requirements",
          "To end book discussions permanently",
          "To request immediate book purchases",
          "To announce a library closure"
        ],
        "answer": 0,
        "evidence": "Starting next month, we will discuss two selected chapters instead.",
        "reasons": [
          "İki bölümlük okuma düzeni üç toplantı denenecek.",
          "Tartışmalar bitmiyor.",
          "Liste kesinleşmeden alım yapılmamalı.",
          "Kütüphane kapanmıyor."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What does \"the discussion will not assume they have done so\" mean?",
        "options": [
          "Members must summarize the whole book",
          "Members can join without reading the remaining chapters",
          "The reading list will stay secret",
          "Members who read everything cannot attend"
        ],
        "answer": 1,
        "evidence": "Members are still welcome to read the rest, but the discussion will not assume they have done so.",
        "reasons": [
          "Tam özet şartı yok.",
          "Done so = read the rest; tümünü okumak ön koşul değil.",
          "Liste on gün önce paylaşılacak.",
          "Tamamını okumak serbest."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What is planned after three meetings?",
        "options": [
          "Everyone receives a free copy",
          "The meeting time changes",
          "Members are asked for feedback",
          "The chapter list is automatically canceled"
        ],
        "answer": 2,
        "evidence": "then ask for feedback before deciding whether to continue.",
        "reasons": [
          "Ücretsiz kitap sözü yok.",
          "Saat aynı kalıyor.",
          "Devam kararı için görüş alınacak.",
          "Otomatik iptal değil değerlendirme."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-cafe-menu",
    "task": "daily-life",
    "title": "The Reusable Cup Offer",
    "topic": "Menu notice",
    "format": "Menu notice",
    "level": "Orta",
    "text": "Bring your own reusable cup and save 30 cents on any hot drink. The discount applies to drinks prepared at the counter; bottled drinks and self-service refills are excluded. We can fill cups up to 450 ml, but the amount of drink depends on the size you order, not the size of your cup. For hygiene reasons, staff may decline cups that are visibly dirty or damaged. The offer is available on weekdays before 11 a.m. and cannot be combined with loyalty-card discounts. If you qualify for both, staff will apply whichever single discount saves you more. Please remove the lid before handing over your cup.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "Which purchase can qualify?",
        "options": [
          "A self-service refill on Tuesday morning",
          "A counter-prepared hot drink on Monday at 10 a.m.",
          "Bottled juice on Friday morning",
          "A hot drink on Saturday at 10 a.m."
        ],
        "answer": 1,
        "evidence": "The discount applies to drinks prepared at the counter;",
        "reasons": [
          "Self-service refills kapsam dışı.",
          "Sıcak içecek, tezgâh, hafta içi ve 11 öncesi koşulları sağlanıyor.",
          "Şişe içecek hariç.",
          "Hafta sonu geçerli değil."
        ]
      },
      {
        "skill": "detail",
        "prompt": "What determines the amount of drink?",
        "options": [
          "Only the cup's capacity",
          "The customer's loyalty points",
          "The size ordered",
          "The arrival time"
        ],
        "answer": 2,
        "evidence": "the amount of drink depends on the size you order, not the size of your cup.",
        "reasons": [
          "Bardak hacmi belirlemiyor.",
          "Puanlar miktarla ilişkilendirilmedi.",
          "Sipariş edilen boyut belirliyor.",
          "Saat yalnızca indirim koşulu."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What if a customer also qualifies for a 50-cent loyalty discount?",
        "options": [
          "Both discounts are applied",
          "The 30-cent discount must be used",
          "Neither discount applies",
          "Only the loyalty discount is applied"
        ],
        "answer": 3,
        "evidence": "staff will apply whichever single discount saves you more.",
        "reasons": [
          "Birleştirme yasak.",
          "Daha az kazandıran indirim zorunlu değil.",
          "Uygun tek indirim uygulanabilir.",
          "50 sent daha fazla tasarruf; yalnızca o uygulanır."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  },
  {
    "id": "daily-volunteer-shift",
    "task": "daily-life",
    "title": "Swapping a Volunteer Shift",
    "topic": "Text chain",
    "format": "Text chain",
    "level": "İleri",
    "text": "Iris: I have a field class next Thursday and can't cover the museum desk from 1 to 4. Can anyone swap?\nBen: I can do 1 to 3, but I have to leave for work then.\nNoor: I can arrive at 2:45. Does that solve it?\nIris: Yes, with a fifteen-minute overlap for the handover. Ben, could you show Noor the new visitor log before you leave?\nBen: Sure, as long as the coordinator approves the split shift.\nNoor: I'll ask her now. Iris, keep your original shift on the calendar until she confirms. Otherwise it may look as if nobody is assigned.\nIris: I'll change it only after we hear back.",
    "questions": [
      {
        "skill": "detail",
        "prompt": "How much time will Ben and Noor have together?",
        "options": [
          "Fifteen minutes",
          "Thirty minutes",
          "One hour",
          "None"
        ],
        "answer": 0,
        "evidence": "Yes, with a fifteen-minute overlap for the handover.",
        "reasons": [
          "14.45–15.00 arası on beş dakika.",
          "Yarım saat değil.",
          "Bir saat değil.",
          "Zamanları örtüşüyor."
        ]
      },
      {
        "skill": "inference",
        "prompt": "What must happen before changing the calendar?",
        "options": [
          "Iris finishes the field class",
          "The coordinator approves the arrangement",
          "Ben leaves the museum",
          "Noor works the entire shift"
        ],
        "answer": 1,
        "evidence": "keep your original shift on the calendar until she confirms.",
        "reasons": [
          "Dersin bitmesi koşul değil.",
          "She koordinatöre gönderme yapar; onay bekleniyor.",
          "Ben'in ayrılması şart değil.",
          "Noor yalnızca son kısmı devralıyor."
        ]
      },
      {
        "skill": "purpose",
        "prompt": "Why keep Iris's name on the calendar for now?",
        "options": [
          "To prevent use of the visitor log",
          "To guarantee her payment",
          "To avoid making the desk look unassigned",
          "To ask her to cancel the class"
        ],
        "answer": 2,
        "evidence": "Otherwise it may look as if nobody is assigned.",
        "reasons": [
          "Defterle ilgili engel yok.",
          "Ücret bilgisi verilmedi.",
          "Atanmamış görünme riskini önlemek istiyor.",
          "Dersin iptali istenmiyor."
        ]
      }
    ],
    "origin": "Özgün çalışma",
    "basis": [
      "ets-spec-2026",
      "ets-practice-2"
    ],
    "batch": "reading-expansion-2026-10-23"
  }
];

