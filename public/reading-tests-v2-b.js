// Independently authored original texts; no topic-substitution templates.
export const readingFormsB=[
  {
    "number": 6,
    "topic": "Ecological connections and public services",
    "words": [
      {
        "title": "A Living Roof",
        "topic": "Environmental design",
        "intro": "A planted roof changes how rain moves through an urban building.",
        "body": "Its growing layer absorbs some rainfall before excess water reaches drains along the roof edges during heavy storms. Stored moisture later returns to the air through evaporation and plant activity. This delay can reduce the sudden flow entering street pipes, although the roof cannot hold unlimited water. Designers must therefore consider the weight of wet soil as well as drainage. A roof that supports plants requires different structural planning from an ordinary bare surface.",
        "notes": [
          "Growing layer: bitkilerin yetiştiği katman.",
          "Absorbs: tekil layer öznesinin suyu emmesini anlatır.",
          "Rainfall: emilen yağış.",
          "Excess water: kapasiteyi aşan fazla su.",
          "Reaches: water tekil öznesiyle uyumlu fiil.",
          "Along: çatı kenarı boyunca konumu belirtir.",
          "Roof edges: çatı kenarları tamlaması.",
          "During: fırtınalar sırasındaki zamanı gösterir.",
          "Storms: heavy ile şiddetli fırtınalar.",
          "Moisture: stored ile tutulmuş nem."
        ],
        "level": "Orta"
      },
      {
        "title": "Hidden Fungal Threads",
        "topic": "Ecology",
        "intro": "Fungi below a forest floor connect with many plant roots.",
        "body": "Their fine threads extend through narrow spaces between soil particles and obtain nutrients beyond the reach of roots alone. Plants supply sugars that fungi cannot produce through photosynthesis. The exchange benefits both partners under many conditions, but its value depends on the soil and the species involved. Some fungi associate with several plants, while others have more restricted partners. These underground relationships make the visible trees part of a much larger biological system.",
        "notes": [
          "Fine threads: ince iplikler.",
          "Extend: çoğul threads öznesinin fiili.",
          "Narrow spaces: dar boşluklar.",
          "Between: parçacıkların arasındaki konumu gösterir.",
          "Particles: soil ile toprak parçacıkları.",
          "Obtain: extend ile paralel fiil.",
          "Beyond: erişimin ötesini gösterir.",
          "Reach: the reach of roots, köklerin erişimi.",
          "Roots: of sonrasındaki çoğul isim.",
          "Plants: yeni cümlenin çoğul öznesi."
        ],
        "level": "Orta"
      },
      {
        "title": "Moving Sand",
        "topic": "Coastal geography",
        "intro": "Coastal dunes are built by wind but held partly by vegetation.",
        "body": "When strong winds lift loose grains from dry beaches, these particles travel until obstacles slow their movement across land. Grass stems trap some of the sand, and roots help hold the growing mound together. Removing vegetation can expose the dune to renewed movement. Yet complete stability is not always desirable, because certain plants and animals depend on open sandy patches. Managing dunes therefore involves maintaining a changing landscape rather than simply preventing every grain from moving.",
        "notes": [
          "Strong winds: kuvvetli rüzgârlar.",
          "Lift: winds öznesinin yalın fiili.",
          "Grains: taşınan kum taneleri.",
          "Dry beaches: kuru plajlar.",
          "These particles: önceki kum tanelerine gönderme.",
          "Travel: parçacıkların hareketini anlatır.",
          "Obstacles: hareketi yavaşlatan engeller.",
          "Their movement: parçacıkların hareketi.",
          "Across: arazi boyunca hareket yönü.",
          "Grass: stems ismini niteleyen isim."
        ],
        "level": "Orta"
      }
    ],
    "daily": [
      {
        "title": "Cloud Storage Notice",
        "topic": "Digital services",
        "format": "Service notice",
        "level": "Orta",
        "text": "Campus Cloud: Your storage allowance will fall to 5 GB on July 1. Accounts above that limit will still allow downloads, but new uploads will be paused. Delete unwanted files or move them elsewhere before July 1 to keep uploading. Shared folders count toward the allowance of their owner, not every person with access.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which function remains available when an account exceeds 5 GB?",
            "options": [
              "Uploading new photographs",
              "Downloading existing files",
              "Increasing the allowance automatically",
              "Transferring ownership without permission"
            ],
            "answer": 1,
            "evidence": "will still allow downloads",
            "reasons": [
              "Yeni yüklemeler durdurulur.",
              "Mevcut dosyaların indirilmesine izin sürer.",
              "Otomatik artış belirtilmiyor.",
              "İzin ve sahiplik devri hakkında işlem sunulmuyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Mira can open a folder owned by her classmate. What does the notice imply?",
            "options": [
              "The folder uses part of Mira’s allowance.",
              "Mira must delete the folder before July 1.",
              "Its size is charged to the classmate’s allowance.",
              "All users must divide its storage equally."
            ],
            "answer": 2,
            "evidence": "count toward the allowance of their owner",
            "reasons": [
              "Erişim sahibi olmak kota sahibi olmak değildir.",
              "Mira için silme zorunluluğu yok.",
              "Kota klasörün sahibine yazılır.",
              "Paylaştırma yapılmadığı açık."
            ]
          }
        ]
      },
      {
        "title": "A Missing Transfer",
        "topic": "Transport",
        "format": "Text messages",
        "level": "Orta",
        "text": "Elena: My train arrives at Central at 18:20. Can I still catch the 18:25 airport coach?\nRavi: Probably not. The coach leaves from Bay 9 outside, and the walk from your platform takes at least ten minutes.\nElena: The next one is 19:00, right?\nRavi: Yes. Book that one. The ticket office closes at 18:30, but online sales stay open until five minutes before each departure.\nElena: I will buy online now rather than queue after arriving.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why does Ravi discourage the 18:25 departure?",
            "options": [
              "The train is expected to be canceled.",
              "The coach no longer serves the airport.",
              "The time available is shorter than the walk.",
              "The ticket office will already be closed."
            ],
            "answer": 2,
            "evidence": "the walk from your platform takes at least ten minutes",
            "reasons": [
              "Tren iptal haberi yok.",
              "Otobüsün güzergâhı değişmiyor.",
              "Beş dakikalık aralık en az on dakikalık yürüyüşe yetmiyor.",
              "Gişe 18.30’a kadar açık."
            ]
          },
          {
            "skill": "detail",
            "prompt": "When do online sales for the 19:00 coach close?",
            "options": [
              "18:25",
              "18:30",
              "18:50",
              "18:55"
            ],
            "answer": 3,
            "evidence": "until five minutes before each departure",
            "reasons": [
              "Bu önceki seferin kalkışı.",
              "Bu gişe kapanışı.",
              "On dakika değil beş dakika önce kapanır.",
              "19.00’dan beş dakika önce 18.55."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What is Elena’s final decision intended to avoid?",
            "options": [
              "Waiting in a ticket-office line",
              "Walking to Bay 9",
              "Taking a later coach",
              "Using an electronic ticket"
            ],
            "answer": 0,
            "evidence": "rather than queue after arriving",
            "reasons": [
              "Son mesaj kuyruktan kaçınmayı söylüyor.",
              "Bay 9’a yine yürüyecek.",
              "19.00 seferini kabul ediyor.",
              "Çevrimiçi bilet alacak."
            ]
          }
        ]
      },
      {
        "title": "Printer Credit Receipt",
        "topic": "Campus purchases",
        "format": "Receipt",
        "level": "Başlangıç",
        "text": "PRINT DESK — Order 842\nBinding: $4.00\nPrinting: $6.00\nStudent credit applied: -$3.00\nAmount paid: $7.00\nCollection: Thursday after 14:00. Show this receipt or your order number. Uncollected work is kept for fourteen days. Credit applies to printing only and cannot be exchanged for cash.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What can a customer show instead of this receipt?",
            "options": [
              "A class timetable",
              "An order number",
              "A credit-card statement",
              "A completed application"
            ],
            "answer": 1,
            "evidence": "or your order number",
            "reasons": [
              "Ders çizelgesi kabul edilen belge değil.",
              "Sipariş numarası makbuzun alternatifi.",
              "Banka dökümü belirtilmiyor.",
              "Başvuru formu istenmiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Which charge can the student credit reduce?",
            "options": [
              "Binding",
              "Storage after collection",
              "Printing",
              "Any cash purchase"
            ],
            "answer": 2,
            "evidence": "Credit applies to printing only",
            "reasons": [
              "Ciltleme krediye dahil değil.",
              "Depolama ücreti belirtilmiyor.",
              "Kredi yalnız baskı ücretini azaltır.",
              "Nakit olarak kullanılamaz."
            ]
          }
        ]
      },
      {
        "title": "Community Fridge Shift",
        "topic": "Volunteering",
        "format": "Email",
        "level": "Orta",
        "text": "Subject: Saturday fridge team\nHello volunteers, please check expiry dates before placing donations in the community fridge. Food in damaged packaging must be set aside for the coordinator, even if the date is acceptable. Write the arrival date on all accepted items. We have enough drivers this week, so anyone who volunteered to collect food should instead help label and sort it at the center. Doors open at 8:30; the public collection period begins at 10:00. Please finish sorting by 9:45 so we can clean the tables. Thanks, Noor.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What should volunteers do with a sealed item in damaged packaging?",
            "options": [
              "Place it in the fridge if its date is valid",
              "Give it directly to a visitor",
              "Ask the coordinator to review it",
              "Throw away every item from the same donor"
            ],
            "answer": 2,
            "evidence": "Food in damaged packaging must be set aside for the coordinator",
            "reasons": [
              "Geçerli tarih hasarı geçersiz kılmaz.",
              "Doğrudan ziyaretçiye verilmiyor.",
              "Koordinatöre ayrılması isteniyor.",
              "Bağışçının diğer yiyecekleri hakkında toplu karar yok."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What has changed for some volunteers?",
            "options": [
              "They will help inside rather than collect donations.",
              "They must supply their own vehicles.",
              "They will arrive after the public.",
              "They are no longer needed this week."
            ],
            "answer": 0,
            "evidence": "should instead help label and sort it at the center",
            "reasons": [
              "Toplama görevlileri merkezde etiketleme ve ayırmaya yönlendiriliyor.",
              "Araç talebi yok.",
              "Gönüllüler halka açılıştan önce çalışacak.",
              "Görev değişiyor; gönüllülük iptal edilmiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What should be written on accepted donations?",
            "options": [
              "The donor’s address",
              "The date they arrive",
              "The coordinator’s name",
              "The time the doors close"
            ],
            "answer": 1,
            "evidence": "Write the arrival date on all accepted items",
            "reasons": [
              "Adres istenmiyor.",
              "Geliş tarihi yazılmalı.",
              "İsim etiketi değil.",
              "Kapanış saati değil."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "The Afterlife of a Fallen Tree",
        "topic": "Forest ecology",
        "format": "Academic passage",
        "level": "Orta",
        "text": "A fallen tree may look like a dead end in a forest, but it can become a nursery. As fungi soften its wood, the trunk holds water like a sponge. Seeds landing on this damp surface are less likely to dry out than seeds on exposed ground. The elevated position also lifts seedlings above some of the thick leaf litter that prevents small roots from reaching moisture.\n\nSuch trunks are often called nurse logs. Their usefulness changes as they decay. Recently fallen wood may be too hard for roots to penetrate, whereas an older, crumbling log provides spaces that roots can enter. Eventually the original wood disappears. A row of mature trees may then remain raised above the soil, marking the line of a trunk that can no longer be seen.\n\nNot every tree species relies equally on these sites. Seeds that are large or tolerant of dry conditions may establish themselves directly on the forest floor. Nurse logs therefore create opportunities for particular plants rather than offering a universal solution. Their importance shows why removing all fallen wood can alter the next generation of a forest, even when the living trees are left standing.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "Which statement best expresses the passage’s central point?",
            "options": [
              "Fallen wood can influence which trees become established.",
              "Fallen wood benefits tree species equally as it decays.",
              "The loss of fallen wood affects fungi but leaves forest regeneration unchanged.",
              "Seed size matters only after young trees become mature."
            ],
            "answer": 0,
            "evidence": "Nurse logs therefore create opportunities for particular plants",
            "reasons": [
              "Metin düşmüş gövdelerin bazı türlerin yerleşmesini etkilediğini açıklıyor.",
              "Son paragraf türlerin aynı ölçüde yararlanmadığını söyler.",
              "Son cümle yeni ağaç neslinin etkilenebileceğini belirtir.",
              "Tohum boyutu ilk yerleşmeyle ilişkilidir."
            ]
          },
          {
            "skill": "detail",
            "prompt": "How does a log’s height help some seedlings?",
            "options": [
              "It keeps their roots out of the decaying wood.",
              "It places them above a barrier formed by leaves.",
              "It allows them to draw moisture from dry litter.",
              "It delays their growth until the log has disappeared."
            ],
            "answer": 1,
            "evidence": "above some of the thick leaf litter",
            "reasons": [
              "Kökler daha sonra gövdeye girebilir; yükseklik onları dışarıda tutmak için değil.",
              "Kalın yaprak örtüsünün üstüne çıkmalarını sağlar.",
              "Kuru örtüden su çekmek değil neme erişim engelini aşmak anlatılır.",
              "Fideler gövde kaybolmadan büyür."
            ]
          },
          {
            "skill": "relation",
            "prompt": "What relationship between decay and root growth is described?",
            "options": [
              "Roots can enter more easily after wood begins to break down.",
              "The hardest new wood offers the easiest entry for roots.",
              "Root entry must wait until none of the original trunk remains.",
              "Older wood supports roots because decay removes its moisture."
            ],
            "answer": 0,
            "evidence": "an older, crumbling log provides spaces that roots can enter",
            "reasons": [
              "Parçalanan gövdede köklerin gireceği boşluklar oluşur.",
              "Yeni gövdenin fazla sert olabildiği söylenir.",
              "Kökler çürüyen gövdeye girebilir; tamamen kaybolmasını beklemez.",
              "Yarar nem tutmasıdır; nemin yok olması değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A raised line of trees could be evidence of what?",
            "options": [
              "A gap where fallen leaves never accumulated",
              "A former fallen trunk beneath the trees",
              "A boundary between species with different seed sizes",
              "A line where roots could not reach the forest floor"
            ],
            "answer": 1,
            "evidence": "marking the line of a trunk that can no longer be seen",
            "reasons": [
              "Yaprakların hiç birikmediği gösterilmiyor.",
              "Artık görünmeyen gövdenin çizgisi kalabilir.",
              "Tohum boyutu farklılığı bu çizginin açıklaması değil.",
              "Yükselmiş ağaçlar köklerin yere erişemediğini göstermez."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author discuss large seeds in the final paragraph?",
            "options": [
              "To explain why larger seeds decay more slowly than trunks",
              "To qualify the benefits previously described",
              "To show that seed size changes as a nurse log deteriorates",
              "To identify the species that remove fallen wood from forests"
            ],
            "answer": 1,
            "evidence": "Seeds that are large or tolerant of dry conditions may establish themselves directly",
            "reasons": [
              "Tohum çürüme hızı karşılaştırılmıyor.",
              "Bazı tohumların gövdeye daha az ihtiyaç duyması genellemeyi sınırlar.",
              "Tohum boyutunun süreçte değiştiği söylenmiyor.",
              "Odun kaldıran türler değil yerleşen bitkiler ele alınıyor."
            ]
          }
        ],
        "structure": "mechanism-and-lifecycle"
      },
      {
        "title": "Where Fresh and Salt Water Meet",
        "topic": "Estuarine ecology",
        "format": "Academic passage",
        "level": "Orta",
        "text": "An estuary receives fresh water from rivers and salt water from the sea. It is tempting to imagine the two mixing into a uniform liquid. In reality, the amount of salt can vary sharply within a small area. Fresh water is generally less dense, so it may spread over a deeper layer of saltier water. Tides and wind can disrupt this arrangement, while a large river discharge may strengthen it.\n\nThese changing conditions create a challenge for organisms. An animal unable to regulate the salt concentration inside its body may lose or gain too much water when surrounding conditions shift. Some estuarine species tolerate a wide range of salinity. Others avoid rapid changes by moving or closing protective shells until conditions improve.\n\nThe boundary is important for nutrients as well. Fine particles carried by rivers can gather where fresh and salt water meet, providing food for small organisms. However, a productive feeding area is not necessarily a stable home. The same tide that delivers food can also change temperature and salinity. Estuarine life therefore depends on handling variation, not simply taking advantage of abundant resources. A sample collected at one depth and time cannot describe the whole environment.",
        "questions": [
          {
            "skill": "vocabulary",
            "prompt": "In the first paragraph, “uniform” most nearly means",
            "options": [
              "completely still",
              "the same throughout",
              "unusually warm",
              "free of living organisms"
            ],
            "answer": 1,
            "evidence": "mixing into a uniform liquid",
            "reasons": [
              "Uniform hareket durumu değildir.",
              "Ardından küçük alandaki tuzluluk farkları anlatılarak her yerde aynı olma fikri reddedilir.",
              "Sıcaklık burada tanım değil.",
              "Canlı bulunmaması anlamına gelmez."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Why can fresh water form an upper layer?",
            "options": [
              "It usually has a lower density.",
              "River discharge pushes the denser water to the surface.",
              "It becomes denser after losing salt at the river mouth.",
              "Tides prevent any salt water from mixing into its layer."
            ],
            "answer": 0,
            "evidence": "Fresh water is generally less dense",
            "reasons": [
              "Yoğunluğunun daha düşük olması üstte yayılmasını açıklar.",
              "Üstteki katman daha az yoğun sudur; yoğun suyu yukarı itme açıklaması yok.",
              "Tuz kaybıyla yoğunlaşma mekanizması verilmez.",
              "Gelgit katmanları bozabilir; karışmayı tümden engellemez."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which response to changing salinity is NOT mentioned?",
            "options": [
              "Moving to another place",
              "Closing a shell",
              "Tolerating a broad range of conditions",
              "Keeping the surrounding salinity unchanged"
            ],
            "answer": 3,
            "evidence": "moving or closing protective shells",
            "reasons": [
              "Yer değiştirme açıkça var.",
              "Kabuk kapatma açıkça var.",
              "Geniş tuzluluk aralığına dayanma belirtiliyor.",
              "Canlıların çevredeki tuzluluğu sabit tuttuğu söylenmez."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does the contrast between a feeding area and a stable home emphasize?",
            "options": [
              "A rich feeding site must attract organisms unable to regulate salt.",
              "Resource abundance does not remove the difficulty of changing conditions.",
              "The movement that brings food eventually makes estuaries stable.",
              "Organisms gain food only by staying in one saltier layer."
            ],
            "answer": 1,
            "evidence": "a productive feeding area is not necessarily a stable home",
            "reasons": [
              "Yalnız bu tip canlıları çektiği belirtilmez.",
              "Besin bolluğu ve çevresel istikrar ayrı özelliklerdir.",
              "Aynı hareket sıcaklık ve tuzluluğu değiştirebilir.",
              "Tek katmanda kalma zorunluluğu çıkarılamaz."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Which sampling plan would best address the limitation in the last sentence?",
            "options": [
              "Collecting a larger volume once from the same depth",
              "Measuring several depths at different tidal stages",
              "Comparing only the highest-salinity sites at one moment",
              "Taking repeated samples from the surface at the river mouth only"
            ],
            "answer": 1,
            "evidence": "at one depth and time cannot describe the whole environment",
            "reasons": [
              "Miktar artışı zaman ve derinlik farkını kapsamaz.",
              "Birden fazla derinlik ve gelgit evresi her iki değişkenliği kapsar.",
              "Yalnız tuzlu yerlerin tek zamanlı ölçümü eksik kalır.",
              "Tek yüzey ve konum derinlik değişimini dışarıda bırakır."
            ]
          }
        ],
        "structure": "gradient-and-adaptation"
      },
      {
        "title": "Succession Without a Fixed Finish",
        "topic": "Plant communities",
        "format": "Academic passage",
        "level": "İleri",
        "text": "After a disturbance removes vegetation, a plant community often develops through a sequence known as succession. Bare mineral ground may first support species whose seeds travel easily and whose roots can survive with little organic matter. As those plants die, their remains help build soil. This can make the site suitable for species that could not establish themselves earlier.\n\nAn old interpretation treated succession as a predictable staircase leading to one final, stable community. That image is useful but incomplete. A fire, flood, or grazing animal can redirect development. Two nearby sites with similar climates may receive different seeds at a crucial moment and follow different paths. Even an established forest continues to change when individual trees fall and create sunny gaps.\n\nEcologists therefore distinguish a broad tendency from a guaranteed destination. Changes in soil and shade can make some transitions more likely, but they do not dictate every future species. This distinction matters in restoration. Reintroducing a plant that once occupied a damaged site may fail if the soil conditions supporting it have disappeared. Restoring those conditions can be more important than attempting to reproduce a historical species list immediately.",
        "questions": [
          {
            "skill": "relation",
            "prompt": "How can early plants make a site suitable for later arrivals?",
            "options": [
              "Their remains contribute to soil development.",
              "They make the soil suitable by preventing their own decay.",
              "They benefit later plants mainly by keeping the ground bare.",
              "They prepare the site by requiring the same seeds to arrive again."
            ],
            "answer": 0,
            "evidence": "their remains help build soil",
            "reasons": [
              "Ölü bitki kalıntıları toprağın gelişmesine katkı sağlar.",
              "Toprak oluşumuna kalıntıların parçalanması katkı verir.",
              "Çıplak tutmak değil organik madde birikimi anlatılır.",
              "İlk ve sonraki türler aynı olmak zorunda değil."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does the “staircase” image represent?",
            "options": [
              "Movement between neighboring habitats",
              "A completely random sequence of storms",
              "A fixed progression toward a stable end state",
              "The increasing height of every plant species"
            ],
            "answer": 2,
            "evidence": "leading to one final, stable community",
            "reasons": [
              "Komşu alanlara hareket değil zaman içindeki gelişim.",
              "Rastlantısallık eski görüşün tam tersidir.",
              "Eski görüş öngörülebilir basamaklarla son topluluğa varışı savunur.",
              "Boy artışı hakkında mecaz değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why could similar neighboring sites develop different vegetation?",
            "options": [
              "The same early plants must prepare their soils in identical ways.",
              "Different seeds may arrive during an important period.",
              "A disturbance can affect only the older of the two sites.",
              "Established forests in the two sites can no longer change."
            ],
            "answer": 1,
            "evidence": "receive different seeds at a crucial moment",
            "reasons": [
              "Benzer iklimler bütün yerel gelişimleri eşitlemez.",
              "Kritik anda gelen türler yolları ayırabilir.",
              "Bozulmanın yalnız yaşlı alanı etkilediği söylenmiyor.",
              "Ağaç devrilmeleri yerleşmiş ormanda da değişim yaratır."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Dictate” in the final paragraph is closest in meaning to",
            "options": [
              "record",
              "delay",
              "determine",
              "observe"
            ],
            "answer": 2,
            "evidence": "they do not dictate every future species",
            "reasons": [
              "Kayıt değil belirleyicilik anlamı var.",
              "Zaman geciktirme değil.",
              "Bütün geleceği kesin belirlememeyi anlatır.",
              "Gözlemleme anlamı değil."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What conclusion about restoration does the passage support?",
            "options": [
              "A historical species list supplies the environmental conditions plants need.",
              "Environmental conditions and uncertain pathways must be considered.",
              "Replacing a mature forest with early plants always restores its previous state.",
              "Once the original species return, further disturbance becomes unlikely."
            ],
            "answer": 1,
            "evidence": "Restoring those conditions can be more important",
            "reasons": [
              "Tür listesi koşulların yerini tutmaz.",
              "Koşullar ve gelişimin tek bir yola bağlı olmaması dikkate alınmalıdır.",
              "Gelişimin tek ve garantili bir yolu olmadığı açıklanıyor.",
              "Tür dönüşünün bozulma olasılığını azalttığı söylenmiyor."
            ]
          }
        ],
        "structure": "revising-a-deterministic-model"
      }
    ]
  },
  {
    "number": 7,
    "topic": "Earth processes and everyday decisions",
    "words": [
      {
        "title": "The Frozen Ground",
        "topic": "Earth science",
        "intro": "Water can break solid rock without a hammer or any moving machinery.",
        "body": "When liquid water enters small cracks, cold nights sometimes freeze the trapped moisture and increase pressure inside narrow spaces. Repeated freezing and melting can gradually widen these openings until pieces separate from the rock. This process works best where temperatures repeatedly cross the freezing point. Permanently frozen conditions do not produce the same repeated expansion. The loose fragments may remain nearby or be carried downhill by gravity, contributing material to soils and streams.",
        "notes": [
          "Liquid water: sıvı su.",
          "Enters: water tekil öznesinin fiili.",
          "Cracks: suyun girdiği çatlaklar.",
          "Nights: cold ile soğuk geceler.",
          "Freeze: nights çoğul öznesinin fiili.",
          "Trapped moisture: içeride kalmış nem.",
          "And: freeze ve increase eylemlerini bağlar.",
          "Pressure: increase pressure, basıncı artırmak.",
          "Narrow spaces: dar boşluklar.",
          "Repeated: freezing sözcüğünü niteleyerek tekrarlanan donmayı anlatır."
        ],
        "level": "Orta"
      },
      {
        "title": "Finding Groundwater",
        "topic": "Hydrology",
        "intro": "Underground water does not usually flow through enormous open lakes.",
        "body": "Instead, much groundwater occupies tiny spaces between loose sediments or follows fractures through solid rocks below the surface in connected layers. Wells reach these saturated layers and provide routes through which water can rise or be pumped upward. The supply depends partly on rain entering the ground elsewhere. Pumping faster than water is replaced can lower the underground level, so a productive well today does not guarantee a constant supply indefinitely.",
        "notes": [
          "Much: groundwater gibi sayılamayan isimle miktar belirtir.",
          "Occupies: yeraltı suyunun boşluklarda bulunmasını anlatır.",
          "Spaces: tiny ile küçük boşluklar.",
          "Loose sediments: gevşek tortullar.",
          "Or: suyun iki farklı yolunu seçenekli bağlar.",
          "Fractures: follows sonrasında izlenen çatlaklar.",
          "Solid rocks: katı kayaçlar.",
          "Below: yüzeyin altındaki konumu belirtir.",
          "Surface: the ile yer yüzeyi.",
          "Connected layers: suyun bulunduğu bağlantılı katmanlar."
        ],
        "level": "Orta"
      },
      {
        "title": "A Calendar in Clay",
        "topic": "Geology",
        "intro": "Some lake beds preserve a seasonal pattern in their layers of sediment.",
        "body": "During warmer months, streams carry coarse material into quiet water while winter deposits often contain finer particles and darker matter. When these contrasting layers remain undisturbed, a light and dark pair can represent one year. Counting pairs may therefore establish a local sequence of events. The method requires caution because storms can add extra layers and animals can disturb older deposits. Clear seasonal bands are valuable records, but their appearance alone does not prove an uninterrupted calendar.",
        "notes": [
          "Warmer months: daha sıcak aylar.",
          "Streams: tortuyu taşıyan akarsular.",
          "Coarse material: iri taneli malzeme.",
          "Into: sakin suyun içine yöneliş.",
          "Water: quiet ile sakin su.",
          "Winter deposits: kış birikintileri.",
          "Often: contain eyleminin sıklığını belirtir.",
          "Finer particles: daha ince parçacıklar.",
          "And: particles ve matter nesnelerini bağlar.",
          "Matter: darker ile daha koyu madde."
        ],
        "level": "Orta"
      }
    ],
    "daily": [
      {
        "title": "Bus Stop Relocation",
        "topic": "Transport",
        "format": "Public notice",
        "level": "Başlangıç",
        "text": "ROUTE 24 — From Monday, buses toward the hospital will use Stop C beside the post office while pavement repairs close Stop A. Buses toward the station will continue using Stop B. The temporary arrangement ends when the barriers are removed, not on a fixed date. Live departure screens may still label the hospital stop as A.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Where should a hospital-bound passenger wait?",
            "options": [
              "Stop A",
              "Stop B",
              "Stop C",
              "Inside the station"
            ],
            "answer": 2,
            "evidence": "will use Stop C beside the post office",
            "reasons": [
              "A durağı kapalı.",
              "B istasyon yönü için.",
              "Hastane yönü geçici olarak C’yi kullanır.",
              "İstasyon içi bekleme noktası değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might a passenger need to disregard a screen label?",
            "options": [
              "The screens will show the wrong departure times.",
              "The displayed stop letter may not reflect the temporary move.",
              "The screens describe a different bus route.",
              "All screens will be switched off during repairs."
            ],
            "answer": 1,
            "evidence": "may still label the hospital stop as A",
            "reasons": [
              "Saatlerin yanlış olacağı söylenmiyor.",
              "A harfi taşınmayı henüz yansıtmayabilir.",
              "Aynı güzergâhın tabelası söz konusu.",
              "Ekranların kapatılması yok."
            ]
          }
        ]
      },
      {
        "title": "Club Magazine Permissions",
        "topic": "Student activities",
        "format": "Club memo",
        "level": "Orta",
        "text": "To: Student magazine contributors\nWe can print photographs taken by contributors, but each identifiable person in a photograph must first approve its use. Landscapes without identifiable people need no such approval. Please upload captions separately from image files so the layout team can edit the wording. The deadline for articles is Wednesday; photographs may arrive by Friday. Material received after its relevant deadline will be considered for the next issue, not rejected permanently. — Editorial team",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which photograph can be printed without obtaining a person’s approval?",
            "options": [
              "A close-up of a club member",
              "A group photograph with recognizable faces",
              "A landscape with no identifiable people",
              "A portrait copied from a newspaper"
            ],
            "answer": 2,
            "evidence": "Landscapes without identifiable people need no such approval",
            "reasons": [
              "Kimliği belli kişinin onayı gerekir.",
              "Tanınabilir gruptaki her kişinin onayı gerekir.",
              "İnsanların teşhis edilemediği manzara istisnadır.",
              "Gazeteden kopyalanan görsel katkıcının çekimi şartını karşılamaz."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why must captions be uploaded separately?",
            "options": [
              "To prevent photographers from writing them",
              "To allow the layout team to revise the text",
              "To keep the captions out of the printed issue",
              "To make all file deadlines identical"
            ],
            "answer": 1,
            "evidence": "so the layout team can edit the wording",
            "reasons": [
              "Fotoğrafçının yazması yasaklanmıyor.",
              "Metni düzenleyebilmeleri için ayrı dosya isteniyor.",
              "Basılmaması hedeflenmiyor.",
              "Teslim günleri hâlâ farklı."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What happens to an article submitted on Thursday?",
            "options": [
              "It must be printed in the current issue.",
              "It will be considered for a later issue.",
              "It will be returned without ever being read.",
              "It receives the same deadline as photographs."
            ],
            "answer": 1,
            "evidence": "will be considered for the next issue",
            "reasons": [
              "Çarşamba makale son tarihini kaçırır.",
              "Geç içerik sonraki sayı için değerlendirilir.",
              "Kalıcı ret olmadığı açık.",
              "Fotoğrafın cuma tarihi makaleye uygulanmaz."
            ]
          }
        ]
      },
      {
        "title": "Repair Shop Collection",
        "topic": "Shopping",
        "format": "Collection slip",
        "level": "Başlangıç",
        "text": "HARBOR CYCLE REPAIRS\nBicycle ready for collection: Friday, 12:00 onward.\nBalance due: $18. Parts already paid for.\nBring the numbered claim tag. If someone else collects your bicycle, give them the tag and a signed note naming them. We cannot release bicycles on a telephone request alone.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What does the remaining $18 represent?",
            "options": [
              "The amount still owed",
              "A refundable deposit",
              "An additional parts payment already made",
              "The price of a new claim tag"
            ],
            "answer": 0,
            "evidence": "Balance due: $18",
            "reasons": [
              "Balance due ödenecek kalan miktardır.",
              "Depozito olarak adlandırılmıyor.",
              "Parçalar zaten ödenmiş.",
              "Etiket ücreti yok."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What must a friend have to collect the bicycle?",
            "options": [
              "Only a telephone message",
              "Only the owner’s name",
              "The claim tag and a signed authorization",
              "A new repair appointment"
            ],
            "answer": 2,
            "evidence": "the tag and a signed note naming them",
            "reasons": [
              "Telefon tek başına yeterli değil.",
              "İsim söylemek belge şartını karşılamaz.",
              "Numaralı etiket ve adına düzenlenmiş imzalı not gerekir.",
              "Yeni randevu değil teslim izni gerekir."
            ]
          }
        ]
      },
      {
        "title": "A Shorter Cleaning Shift",
        "topic": "Volunteer planning",
        "format": "Text chain",
        "level": "Orta",
        "text": "Luca: Rain is forecast after noon. Should we cancel Sunday’s river cleanup?\nMei: The morning forecast is dry. Let’s keep the 9:00 start but finish at 11:00 instead of 13:00.\nLuca: We will have fewer hours to cover both banks.\nMei: Then concentrate on the eastern bank. The western path is already muddy, and the council crew will handle it next week.\nLuca: I will update the map and tell volunteers to bring their own water.\nMei: Please remind them that gloves are supplied, so nobody needs to buy a pair.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "What arrangement do the speakers settle on?",
            "options": [
              "Canceling all work until next week",
              "Cleaning a smaller area during a shorter morning shift",
              "Starting after the forecast rain",
              "Assigning volunteers to both banks until 13:00"
            ],
            "answer": 1,
            "evidence": "finish at 11:00 instead of 13:00",
            "reasons": [
              "Sabah etkinliği korunuyor.",
              "Süre kısalıyor ve doğu kıyısına odaklanılıyor.",
              "Başlangıç 9.00 kalıyor.",
              "Hem alan hem bitiş değişiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Who is expected to clean the western path?",
            "options": [
              "Sunday’s first volunteer group",
              "A council crew",
              "Luca alone",
              "Local shop employees"
            ],
            "answer": 1,
            "evidence": "the council crew will handle it next week",
            "reasons": [
              "Pazar grubu doğu kıyısında.",
              "Batı yolu belediye ekibine bırakılıyor.",
              "Luca haritayı güncelleyecek.",
              "Dükkan çalışanları yok."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which action is NOT required of volunteers?",
            "options": [
              "Bringing drinking water",
              "Arriving for a 9:00 start",
              "Purchasing gloves",
              "Finishing the cleanup by 11:00"
            ],
            "answer": 2,
            "evidence": "nobody needs to buy a pair",
            "reasons": [
              "Kendi sularını getirmeleri isteniyor.",
              "9.00 başlangıcı korunuyor.",
              "Eldiven verildiği için satın alma gerekmiyor.",
              "Kısaltılan çalışma 11.00’de bitecek."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "A River That Moves Sideways",
        "topic": "Fluvial geography",
        "format": "Academic passage",
        "level": "Orta",
        "text": "A river flowing across a broad plain rarely keeps the same course forever. In a curved section, water often moves faster along the outside bank than along the inside bank. Faster flow removes material from the outer edge, while slower water deposits sediment on the inner edge. A bend can therefore migrate sideways even when the river continues moving toward the same distant outlet.\n\nAs neighboring bends grow, the strip of land between them may become narrow. During a flood, water can cut through this strip and take the shorter route. The abandoned loop may become a curved lake, separated from the main channel by later deposits. A map showing such a lake can reveal where the river once flowed.\n\nThis process complicates the idea of a permanent river boundary. A fence placed safely away from the water may eventually stand beside an eroding bank. Straightening a channel can protect one location but increase the speed of water entering another. River management consequently requires attention to connected stretches of the channel, not only the property immediately threatened. The river is a moving system rather than a fixed line drawn across the land.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What usually happens along the inside of a river bend?",
            "options": [
              "Faster flow removes the material carried from the outer bank.",
              "Sediment is deposited by slower water.",
              "Slower flow cuts a new route through the bank.",
              "Deposited material is returned upstream during each bend."
            ],
            "answer": 1,
            "evidence": "slower water deposits sediment on the inner edge",
            "reasons": [
              "Hızlı aşınma dış kıyıda; içeride çökelme var.",
              "Yavaş akım iç kıyıda tortu bırakır.",
              "Kısa yol taşkının dar şeridi kesmesiyle oluşabilir.",
              "Tortunun yukarı geri taşınması anlatılmıyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How can a flood lead to a curved lake?",
            "options": [
              "By depositing enough sediment to block the river outlet",
              "By creating a shortcut that abandons a loop",
              "By deepening the outside of every bend equally",
              "By moving both banks without changing the channel route"
            ],
            "answer": 1,
            "evidence": "water can cut through this strip and take the shorter route",
            "reasons": [
              "Göl açıklaması çıkışın kapanması değil eski kıvrımın dışarıda kalmasıdır.",
              "Dar kara şeridini kesen kısa yol eski kıvrımı dışarıda bırakır.",
              "Eşit derinleşme gölün oluşum mekanizması değil.",
              "Eski kıvrımın terk edilmesi güzergâhı değiştirir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What could an isolated curved lake indicate?",
            "options": [
              "The location of an earlier river channel",
              "The current position of the river’s fastest flow",
              "The point where erosion must stop permanently",
              "The side of the river least affected by past floods"
            ],
            "answer": 0,
            "evidence": "where the river once flowed",
            "reasons": [
              "Eski nehir yatağına işaret edebilir.",
              "Eski göl mevcut ana akımın hızını göstermez.",
              "Aşınmanın kalıcı duracağı sonucu çıkmaz.",
              "Göl geçmiş taşkınla oluşmuş olabilir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why is the fence mentioned?",
            "options": [
              "To show that moving a fence changes the river’s distant outlet",
              "To show that a seemingly secure boundary can become exposed",
              "To argue that a fence slows the outside flow around a bend",
              "To explain how landowners can prevent inner-bank deposition"
            ],
            "answer": 1,
            "evidence": "may eventually stand beside an eroding bank",
            "reasons": [
              "Çitin yeri nehir çıkışını değiştirmez.",
              "Uzak görünen mülk sınırı aşınmaya yaklaşabilir.",
              "Çit hidrolik çözüm olarak sunulmaz.",
              "Çit çökelme önleme yöntemi değil risk örneğidir."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which approach to river management is most consistent with the passage?",
            "options": [
              "Protecting one bend without examining changes farther along the river",
              "Considering how changes affect other channel sections",
              "Straightening each threatened section to restore its previous speed",
              "Choosing a permanent boundary from the current position of a fence"
            ],
            "answer": 1,
            "evidence": "attention to connected stretches of the channel",
            "reasons": [
              "Metin tek mülkle sınırlı yaklaşımı reddeder.",
              "Bağlantılı kesimlerdeki etkiler düşünülmelidir.",
              "Düzleştirme hızı başka kesimde artırabilir.",
              "Çit örneği sınırın kalıcılığı varsayımını sorgular."
            ]
          }
        ],
        "structure": "erosion-sequence-and-consequences"
      },
      {
        "title": "Magnetic Stripes on the Seafloor",
        "topic": "Plate tectonics",
        "format": "Academic passage",
        "level": "İleri",
        "text": "When molten rock rises at a mid-ocean ridge and cools, some of its minerals acquire a magnetic orientation matching Earth’s field at that time. The rock then carries a record even after the field changes. Earth’s magnetic poles have reversed many times, so rocks formed during different periods can preserve opposite orientations.\n\nMeasurements across ocean ridges revealed bands of alternating orientation. More importantly, the pattern on one side of a ridge resembles the pattern on the other. This symmetry made sense if new crust formed at the ridge and moved outward in both directions. A reversal would then be recorded simultaneously in two strips of newly cooling rock. As spreading continued, those matching strips would move farther apart.\n\nThe bands did more than show that the field had reversed. They supplied a way to connect magnetic history with the movement of the seafloor. If the age of a reversal is known, the distance of its matching bands from the ridge can help estimate a spreading rate. The pattern is therefore both a record of changing magnetism and evidence that an ocean floor, despite appearing solid and permanent, is continually renewed.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why does the author explain what happens as molten rock cools?",
            "options": [
              "To establish how a magnetic record becomes preserved",
              "To explain why older bands move faster than newer ones",
              "To show how the field’s strength fixes the spacing of ridges",
              "To establish that every reversal occurs during an eruption"
            ],
            "answer": 0,
            "evidence": "minerals acquire a magnetic orientation",
            "reasons": [
              "Katılaşırken alan kaydının oluşması sonraki kanıtı açıklar.",
              "Eski şeritlerin daha hızlı gittiği anlatılmıyor.",
              "Alan gücü sırt aralığını belirleyen değişken değil.",
              "Her dönüşün belirli püskürmeyle eşleşmesi gerekmez."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What feature of the bands was especially important to the spreading explanation?",
            "options": [
              "Their equal distance from every continental coastline",
              "Their resemblance on opposite sides of a ridge",
              "Their identical width in all ocean basins",
              "Their reversal whenever the modern field changes"
            ],
            "answer": 1,
            "evidence": "the pattern on one side of a ridge resembles the pattern on the other",
            "reasons": [
              "Kıyılara uzaklık değil sırta göre simetri önemli.",
              "İki taraftaki eşleşme karşılıklı yayılmayı destekler.",
              "Bütün havzalarda aynı genişlik iddiası yok.",
              "Eski kaya kaydı korur; anında değişmez."
            ]
          },
          {
            "skill": "inference",
            "prompt": "If spreading continues after a reversal, what happens to the matching bands?",
            "options": [
              "They move farther from each other.",
              "They remain equally close to the ridge as new rock forms.",
              "They exchange their magnetic orientations as they move.",
              "They become one continuous strip beneath the ridge."
            ],
            "answer": 0,
            "evidence": "those matching strips would move farther apart",
            "reasons": [
              "Yeni kabuk araya girdikçe uzaklaşırlar.",
              "Oluşan yeni kabuk eskiyi dışa taşır.",
              "Yönelim kaydı hareket sırasında değişmez.",
              "Birleşmek yerine ayrılırlar."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Simultaneously” most nearly means",
            "options": [
              "at different depths",
              "at the same time",
              "in opposite climates",
              "without any measurement"
            ],
            "answer": 1,
            "evidence": "recorded simultaneously in two strips",
            "reasons": [
              "Derinlik değil zaman ilişkisi.",
              "İki şeritte aynı zamanda kaydı anlatır.",
              "İklim karşıtlığı yok.",
              "Ölçüm gereksizliği anlamı taşımaz."
            ]
          },
          {
            "skill": "relation",
            "prompt": "Why must a reversal’s age be known to estimate a spreading rate?",
            "options": [
              "A rate relates distance traveled to elapsed time.",
              "The age gives the width of the ridge without measuring distance.",
              "A reversal fixes the speed independently of the bands’ positions.",
              "Only the most recent magnetic period can be preserved."
            ],
            "answer": 0,
            "evidence": "the age of a reversal is known, the distance",
            "reasons": [
              "Yayılma hızı için uzaklıkla birlikte geçen süre gerekir.",
              "Mesafe ayrıca ölçülmelidir.",
              "Yaş ve uzaklığın birlikte kullanılması anlatılıyor.",
              "Çok sayıda dönemin bantları korunur."
            ]
          }
        ],
        "structure": "symmetry-as-evidence"
      },
      {
        "title": "Cave Deposits as Climate Archives",
        "topic": "Paleoclimate",
        "format": "Academic passage",
        "level": "İleri",
        "text": "Water entering a limestone cave often carries dissolved minerals. When a drop releases some of its carbon dioxide into cave air, a small amount of mineral can be left behind. Countless drops can gradually build a stalagmite upward from the floor. Its successive layers may preserve chemical information about the water from which they formed.\n\nResearchers use that information to investigate past environments, but the deposit is not a simple rain gauge. The chemical signal can depend on rainfall, temperature, soil processes, and the route water takes through the rock. A change in a layer may therefore have several possible explanations. Comparing nearby deposits and studying how the cave works today help narrow the alternatives.\n\nDating is equally important. A chemical change is much more useful when researchers can place it on a reliable timeline. Some layers grow slowly, while a dry interval may leave a gap in growth. Treating every equal thickness as an equal span of time would produce a misleading history. Cave deposits are powerful archives precisely when their local formation and uneven growth are investigated, rather than when each visible band is assumed to represent an identical period.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What supplies the material from which a stalagmite grows?",
            "options": [
              "Particles carried directly by air from outside the entrance",
              "Minerals carried in dripping water",
              "Fragments dissolved only after the deposit has hardened",
              "Minerals falling from the roof without a liquid carrier"
            ],
            "answer": 1,
            "evidence": "Water entering a limestone cave often carries dissolved minerals",
            "reasons": [
              "Metin hava değil suyla taşınmayı anlatır.",
              "Su çözünmüş minerali bırakır.",
              "Çözünme birikimden önce suyun yükünü oluşturur.",
              "Damlalar süreçte temel taşıyıcıdır."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What caution is central to the passage?",
            "options": [
              "Each chemical change directly measures a change in annual rainfall.",
              "Deposits must be interpreted using formation conditions and a reliable chronology.",
              "Layer thickness is more reliable than any independently established date.",
              "A complete visible sequence excludes differences in growth speed."
            ],
            "answer": 1,
            "evidence": "their local formation and uneven growth are investigated",
            "reasons": [
              "Yağış dışında birçok etken de sinyali etkiler.",
              "Oluşum koşulları ve eşitsiz zaman akışı yorumda önemlidir.",
              "Kalınlık tek başına zamanı güvenilir vermez.",
              "Görünür tabakalar aynı hızda büyümek zorunda değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might two chemical changes that look alike have different causes?",
            "options": [
              "Several environmental processes can influence the same signal.",
              "Equal-thickness layers must have identical chemical histories.",
              "Water follows the same underground route in every cave.",
              "Older layers record only soil effects while newer layers record rainfall."
            ],
            "answer": 0,
            "evidence": "may therefore have several possible explanations",
            "reasons": [
              "Birden fazla etken aynı sinyali etkileyebilir.",
              "Metin böyle bir eşitlik varsayımını desteklemez.",
              "Yol farklılıkları olası etkenlerden biri.",
              "Yaşa göre böyle bir etken ayrımı yapılmıyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "What problem could result from assigning equal time to equal layer thickness?",
            "options": [
              "Periods with different growth rates would be treated as equivalent.",
              "The effects of soil and rainfall would become easier to separate.",
              "A dry interval would automatically receive a precise calendar date.",
              "Only the chemically unusual layers would need further dating."
            ],
            "answer": 0,
            "evidence": "Some layers grow slowly, while a dry interval may leave a gap",
            "reasons": [
              "Farklı hızlar ve boşluklar süre hesabını bozar.",
              "Hatalı zaman varsayımı nedenleri ayırmayı kolaylaştırmaz.",
              "Büyüme boşluğu tek başına kesin tarih vermez.",
              "Bütün kronoloji için güvenilir zamanlama gerekir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What role does studying a cave’s present behavior serve?",
            "options": [
              "It makes independent dating unnecessary when layers are clear.",
              "It helps evaluate explanations for chemical signals.",
              "It proves that older water followed the same route.",
              "It permits each visible band to be assigned the same duration."
            ],
            "answer": 1,
            "evidence": "help narrow the alternatives",
            "reasons": [
              "Tarihlemenin ayrıca önemli olduğu açık.",
              "Bugünkü işleyiş olası nedenleri daraltır.",
              "Geçmişin aynı olduğu kesinliğini sağlamaz.",
              "Eşit süre varsayımının yanıltıcı olduğu açıklanıyor."
            ]
          }
        ],
        "structure": "proxy-interpretation-and-chronology"
      }
    ]
  },
  {
    "number": 8,
    "topic": "Learning, perception, and campus communication",
    "words": [
      {
        "title": "Reading a Map",
        "topic": "Spatial learning",
        "intro": "A map simplifies a landscape so that useful relationships become visible.",
        "body": "Its symbols represent selected features while their positions preserve important spatial relationships between places that travelers need during unfamiliar journeys. A subway map may distort actual distances to make connections easier to follow. This does not necessarily make the map inaccurate for its intended task. Someone choosing a walking route, however, may need another map that preserves street directions and distances. The best representation therefore depends on the question the user wants to answer.",
        "notes": [
          "Symbols: haritadaki simgeler.",
          "Selected features: seçilmiş özellikler.",
          "While: simgelerin neyi temsil ettiği ile yerlerinin neyi koruduğunu bağlar.",
          "Positions: simgelerin haritadaki yerleri.",
          "Important: spatial relationships öbeğini niteler.",
          "Relationships: mekansal ilişkiler.",
          "Places: between sonrasındaki yerler.",
          "Travelers: need fiilinin çoğul öznesi.",
          "During: yolculuk sırasını gösterir.",
          "Journeys: unfamiliar ile tanıdık olmayan yolculuklar."
        ],
        "level": "Orta"
      },
      {
        "title": "Secondhand Fibers",
        "topic": "Materials and resources",
        "intro": "Recycling a shirt involves more than sorting it by color.",
        "body": "Many modern fabrics combine different fibers whose properties make separation difficult when used clothing reaches industrial recycling facilities for processing. Cotton and polyester respond differently to heat and chemicals. A treatment suitable for one fiber may damage the other. Designers can make future recycling easier by choosing materials with their eventual recovery in mind. Labels that identify a garment’s composition also help workers select an appropriate process, although worn or missing labels can limit their usefulness.",
        "notes": [
          "Modern fabrics: günümüz kumaşları.",
          "Combine: fabrics çoğul öznesinin fiili.",
          "Fibers: different ile farklı lifler.",
          "Properties: whose sonrasında liflerin özellikleri.",
          "Separation: make separation difficult, ayırmayı zorlaştırmak.",
          "When: giysilerin tesise ulaştığı zamanı bağlar.",
          "Clothing: used ile kullanılmış giysi, sayılamayan isim.",
          "Industrial recycling: endüstriyel geri dönüşüm.",
          "Facilities: geri dönüşüm tesisleri.",
          "Processing: for sonrasında işleme sürecini adlandırır."
        ],
        "level": "Orta"
      },
      {
        "title": "The Short Nap",
        "topic": "Sleep and learning",
        "intro": "A short nap can help some people return to work feeling more alert.",
        "body": "However, sleep lasting longer sometimes brings people into deeper stages from which waking feels difficult and causes temporary mental sluggishness. The benefit therefore depends on both timing and duration, not simply on whether someone sleeps. A late afternoon nap may also make it harder to fall asleep at the usual bedtime. People planning a nap need to consider the rest of their sleep schedule rather than treating daytime rest as an isolated event.",
        "notes": [
          "Sleep: lasting ile nitelenen uyku.",
          "Longer: daha uzun sürmeyi anlatır.",
          "Brings: sleep tekil öznesiyle fiil.",
          "Into: uyku aşamalarına geçiş.",
          "Stages: deeper ile daha derin aşamalar.",
          "Which: from which ilgi yapısı.",
          "Feels: waking isim-fiil öznesine uygun fiil.",
          "And: iki etkiyi bağlar.",
          "Temporary: mental sluggishness öbeğini niteler.",
          "Sluggishness: zihinsel ağırlık hali."
        ],
        "level": "Orta"
      }
    ],
    "daily": [
      {
        "title": "A Plan Comparison",
        "topic": "Digital subscriptions",
        "format": "Pricing notice",
        "level": "Orta",
        "text": "STUDENT AUDIO PLANS\nBasic: $4 per month; listen online only.\nTravel: $6 per month; download up to twenty episodes for offline use.\nBoth plans renew monthly. Cancel before your renewal date to avoid the next charge; access continues until the period already paid for ends. Upgrading takes effect immediately, but changing from Travel to Basic takes effect at the next renewal.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which feature distinguishes Travel from Basic?",
            "options": [
              "Monthly renewal",
              "Continued access after cancellation",
              "Listening to downloaded episodes without a connection",
              "The ability to cancel before renewal"
            ],
            "answer": 2,
            "evidence": "download up to twenty episodes for offline use",
            "reasons": [
              "İki plan da aylık yenilenir.",
              "İptal kuralı iki plan için ortaktır.",
              "Çevrimdışı indirme Travel özelliğidir.",
              "İki planda da iptal mümkündür."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A Travel subscriber switches to Basic midway through a paid month. What follows?",
            "options": [
              "Basic begins at the next renewal.",
              "All existing access ends immediately.",
              "The subscriber must cancel both plans first.",
              "A second monthly payment is required immediately."
            ],
            "answer": 0,
            "evidence": "changing from Travel to Basic takes effect at the next renewal",
            "reasons": [
              "Alt plana geçiş bir sonraki yenilemede uygulanır.",
              "Mevcut dönemin erişimi kesilmez.",
              "Önceden iptal etme koşulu yok.",
              "Anında ek ücret belirtilmiyor."
            ]
          }
        ]
      },
      {
        "title": "The Found Notebook",
        "topic": "Campus services",
        "format": "Email exchange",
        "level": "Orta",
        "text": "Subject: Notebook at the library\nStudent: I left a blue notebook near the windows yesterday. Can I collect it this evening?\nLibrary: We have several blue notebooks. Please describe the first page or another identifying feature before coming. The circulation desk keeps recent finds for two days, then sends them to central lost property. If yours is confirmed today, we can hold it at the desk until tomorrow evening.\nStudent: The first page has a hand-drawn map of a garden. I can come tomorrow at 17:00 if that helps.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why does the library request more information?",
            "options": [
              "To distinguish the notebook from similar items",
              "To decide whether notebooks are allowed in the library",
              "To determine the student’s course grade",
              "To replace a missing library card"
            ],
            "answer": 0,
            "evidence": "We have several blue notebooks",
            "reasons": [
              "Aynı renkte birkaç defter olduğu için ayırt edici bilgi gerekiyor.",
              "Defter yasağı tartışılmıyor.",
              "Akademik notla ilgili değil.",
              "Kimlik kartı yerine geçme işlemi yok."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Where are unclaimed items normally sent after two days?",
            "options": [
              "The garden office",
              "The circulation desk",
              "Central lost property",
              "The student’s department"
            ],
            "answer": 2,
            "evidence": "then sends them to central lost property",
            "reasons": [
              "Bahçe yalnız defterdeki çizim.",
              "İlk iki gün bankoda kalıyor.",
              "İki gün sonra merkezi kayıp eşya birimine gidiyor.",
              "Bölüme sevk belirtilmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What condition must be met for the special hold until tomorrow evening?",
            "options": [
              "The student must arrive this evening.",
              "The notebook must be identified as the student’s today.",
              "All blue notebooks must be sent away first.",
              "The student must draw a new map at the desk."
            ],
            "answer": 1,
            "evidence": "If yours is confirmed today",
            "reasons": [
              "Bugün fiziksel geliş şartı yok.",
              "Bugün doğrulanan defter yarına tutulabilir.",
              "Diğer defterlerin sevki koşul değil.",
              "Çizim kimlik özelliği; yeniden çizmesi istenmiyor."
            ]
          }
        ]
      },
      {
        "title": "Film Club Recommendation",
        "topic": "Student activities",
        "format": "Social post",
        "level": "Başlangıç",
        "text": "Film Club: This week we are screening a silent comedy with live piano accompaniment. You do not need to know anything about early cinema. Afterward, our pianist will demonstrate how one scene changes when played with different music. Admission is free, but reserve a seat: last week people had to stand. The demonstration is included in the reservation.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "What does the post mainly encourage readers to do?",
            "options": [
              "Study cinema history before applying",
              "Attend an accessible film-and-music event",
              "Audition to become the club pianist",
              "Pay separately for a music lesson"
            ],
            "answer": 1,
            "evidence": "screening a silent comedy with live piano accompaniment",
            "reasons": [
              "Ön bilgi gerekmediği söyleniyor.",
              "Film ve canlı müzik etkinliğine çağrı yapılıyor.",
              "Piyanist seçmesi değil etkinlik duyurusu.",
              "Ücretsiz ve gösteri rezervasyona dahil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why does the club ask people to reserve?",
            "options": [
              "The pianist needs a list of musical requests.",
              "Seats may be insufficient for everyone who arrives.",
              "Only experienced members may enter.",
              "Reservations determine which comedy is shown."
            ],
            "answer": 1,
            "evidence": "last week people had to stand",
            "reasons": [
              "Müzik isteği toplanmıyor.",
              "Önceki hafta ayakta kalanlar kapasite sorununu gösterir.",
              "Deneyim şartı özellikle reddediliyor.",
              "Film seçimi oylama konusu değil."
            ]
          }
        ]
      },
      {
        "title": "Research Assistant Applications",
        "topic": "Campus employment",
        "format": "Application guidance",
        "level": "Orta",
        "text": "Applicants for the archive assistant post should submit a short statement and a timetable showing their weekly availability. A reference is needed only from applicants invited to interview; do not ask referees to write at this stage. We welcome beginners because training is provided. However, applicants must be available for at least one full afternoon each week. Short periods spread across several days cannot be combined to meet this requirement. Interviews will be online, although the work itself must be done in the archive.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Who needs to provide a reference?",
            "options": [
              "Everyone sending an initial statement",
              "Only applicants invited to interview",
              "Only applicants without archive experience",
              "Only applicants seeking online work"
            ],
            "answer": 1,
            "evidence": "only from applicants invited to interview",
            "reasons": [
              "Başlangıçta referans istenmiyor.",
              "Mülakata çağrılan adaydan istenir.",
              "Deneyim referans şartını belirlemiyor.",
              "İş çevrimiçi değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Which applicant meets the stated availability requirement?",
            "options": [
              "One free hour on each weekday",
              "Two free mornings",
              "A complete free afternoon each week",
              "An online interview slot only"
            ],
            "answer": 2,
            "evidence": "at least one full afternoon each week",
            "reasons": [
              "Kısa parçalar birleştirilemez.",
              "Sabahlar öğleden sonra şartını karşılamaz.",
              "Bir tam öğleden sonra minimumu karşılar.",
              "Mülakat zamanı çalışma uygunluğu değildir."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which condition is NOT required?",
            "options": [
              "Submitting a timetable",
              "Working at the archive",
              "Being free for a full afternoon",
              "Having previous archive experience"
            ],
            "answer": 3,
            "evidence": "We welcome beginners because training is provided",
            "reasons": [
              "Çizelge ilk belgelerden biri.",
              "İş arşivde yapılacak.",
              "Tam öğleden sonra açık koşul.",
              "Yeni başlayanlar kabul edildiği için deneyim zorunlu değil."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "Remembering by Trying to Recall",
        "topic": "Learning science",
        "format": "Academic passage",
        "level": "Orta",
        "text": "Reading a page again can make its contents feel familiar. That feeling is not the same as being able to remember the contents later without the page. When a learner closes the book and tries to explain an idea, the effort exposes what is available in memory and what is missing. This activity is known as retrieval practice.\n\nA mistaken answer does not make the attempt useless. If accurate feedback follows, the learner can compare the attempted answer with the correct explanation and repair the gap. Without feedback, however, an error may remain uncorrected. The value of practice therefore depends partly on what happens after retrieval, not just on the number of attempts.\n\nRetrieval can also be adjusted to the goal. Memorizing a definition may require producing its exact wording, while understanding a process may require explaining why its stages occur in a particular order. Repeating only familiar questions can make performance look strong without revealing whether knowledge transfers to a new problem. Effective practice asks learners to reconstruct meaning and checks the result. It is more demanding than merely recognizing a sentence that has been seen before.",
        "questions": [
          {
            "skill": "relation",
            "prompt": "What distinction opens the passage?",
            "options": [
              "Familiarity with text differs from independent recall.",
              "A passage becomes familiar only after it can be recalled exactly.",
              "The feeling of familiarity reliably predicts later explanation.",
              "Closing the book tests recognition rather than recall."
            ],
            "answer": 0,
            "evidence": "That feeling is not the same as being able to remember",
            "reasons": [
              "Başlangıç tanıdıklık ile metinsiz hatırlamayı ayırır.",
              "Tanıdıklık bağımsız hatırlamadan önce de oluşabilir.",
              "Metin bu güvenilirliği varsaymamak gerektiğini söyler.",
              "Kitapsız açıklama hatırlamadır; görüleni tanıma değil."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What makes a mistaken retrieval attempt potentially useful?",
            "options": [
              "Replacing the difficult question with a familiar one",
              "Receiving accurate feedback afterward",
              "Practicing the attempted answer without checking it",
              "Increasing the number of attempts while omitting correction"
            ],
            "answer": 1,
            "evidence": "If accurate feedback follows",
            "reasons": [
              "Tanıdık soruya geçmek hatayı düzeltmez.",
              "Doğru geri bildirim karşılaştırma ve düzeltme sağlar.",
              "Yanlış yanıtı kontrolsüz tekrar düzeltme sağlamaz.",
              "Geri bildirim olmadan hata kalabilir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might success on repeatedly familiar questions be misleading?",
            "options": [
              "It may not show whether knowledge can be used in a new situation.",
              "It indicates that the learner has no relevant knowledge at all.",
              "It demonstrates that definitions should be practiced before processes.",
              "It reveals how much feedback was given during initial reading."
            ],
            "answer": 0,
            "evidence": "without revealing whether knowledge transfers to a new problem",
            "reasons": [
              "Aktarımın ölçülmemesi başarı görüntüsünü sınırlar.",
              "Tanıdık sorularda başarı bilgi yokluğunu göstermez.",
              "Tanım-süreç sıralaması kuralı verilmez.",
              "Bu başarıdan geçmiş geri bildirim miktarı çıkarılamaz."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author contrast a definition with a process?",
            "options": [
              "To show that definitions need more attempts than processes",
              "To show that practice should reflect what must be learned",
              "To argue that processes require recognition but not retrieval",
              "To explain why exact wording is required for every learning goal"
            ],
            "answer": 1,
            "evidence": "Retrieval can also be adjusted to the goal",
            "reasons": [
              "Deneme sayısının karşılaştırması yapılmıyor.",
              "Hatırlama görevi öğrenme hedefine göre değişebilir.",
              "Süreç açıklaması da bilgiyi üretmeyi gerektirir.",
              "Tam sözcükler yalnız belirli hedeflere uygun olabilir."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "In the last paragraph, “reconstruct” most nearly means",
            "options": [
              "copy without changing",
              "build again from what one knows",
              "remove from consideration",
              "judge by its appearance"
            ],
            "answer": 1,
            "evidence": "reconstruct meaning and checks the result",
            "reasons": [
              "Sözcüğü sözcüğüne kopyalamadan daha etkin bir süreç.",
              "Bilgiyi yeniden kurma anlamı var.",
              "Eleme değil üretim.",
              "Yüzeysel görünüş değil anlamın kurulması."
            ]
          }
        ],
        "structure": "distinction-feedback-application"
      },
      {
        "title": "Why Familiar Patterns Help Memory",
        "topic": "Cognitive psychology",
        "format": "Academic passage",
        "level": "İleri",
        "text": "A row of twelve unrelated letters can be difficult to remember. If the same letters form familiar abbreviations, a reader may organize them into a smaller number of meaningful units. This organization is called chunking. The physical information has not vanished; its mental representation has changed. A unit can now activate knowledge already stored in long-term memory.\n\nExpert performance illustrates the importance of that stored knowledge. An experienced chess player can remember a realistic board position more easily than a beginner because the arrangement contains familiar relationships. If the pieces are scattered into an implausible position, much of that advantage shrinks. Expertise does not simply provide an unlimited container for arbitrary details. It helps when new material connects with patterns learned before.\n\nThe same principle matters in teaching. Dividing a long explanation into short pieces is not automatically meaningful chunking. A learner must understand how the pieces belong together. An abbreviation obvious to an expert may be only another unfamiliar sequence to a novice. Teachers can support organization by making relationships explicit, but they cannot assume that a label already functions as a meaningful unit for everyone who sees it.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "What is the passage mainly explaining?",
            "options": [
              "How familiar organization makes information easier to remember",
              "Why breaking any material into short pieces creates expertise",
              "How experts enlarge the physical amount of information presented",
              "Why abbreviations make prior subject knowledge unnecessary"
            ],
            "answer": 0,
            "evidence": "organize them into a smaller number of meaningful units",
            "reasons": [
              "Anlamlı örgütleme ve önceki bilgi belleği destekler.",
              "Parçaları kısaltmak tek başına anlamlı örgütleme değildir.",
              "Fiziksel bilgi değişmeden zihinsel temsil değişir.",
              "Kısaltmanın işe yaraması önceki bilgiye bağlıdır."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why does the expert’s advantage shrink with implausible chess positions?",
            "options": [
              "The positions connect less well with learned patterns.",
              "The expert tries to memorize fewer pieces than the beginner.",
              "Implausible arrangements demand no use of long-term memory.",
              "The beginner recognizes relationships that experts have forgotten."
            ],
            "answer": 0,
            "evidence": "the arrangement contains familiar relationships",
            "reasons": [
              "Avantaj tanıdık ilişkilerden gelir; rastgele dizilim bunları azaltır.",
              "Hedeflenen parça sayısının değiştiği söylenmez.",
              "Önceki bilgiyle bağın zayıflaması sıfır kullanım demek değildir.",
              "Acemiye özgü üstün tanıma gösterilmiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What remains unchanged when letters are chunked?",
            "options": [
              "The reader’s previous knowledge",
              "The physical information presented",
              "The meaning of every possible abbreviation",
              "The number of meaningful units"
            ],
            "answer": 1,
            "evidence": "The physical information has not vanished",
            "reasons": [
              "Önceki bilgi kullanılır; değişmezlik iddiası o konuda değil.",
              "Sunulan harfler değişmeden zihinsel örgütlenme değişir.",
              "Her kısaltmanın anlamı tartışılmıyor.",
              "Anlamlı birim sayısı azaltılabilir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What point does the unfamiliar abbreviation illustrate?",
            "options": [
              "A label useful to experts may fail to organize information for novices.",
              "All abbreviations are harder to learn than full paragraphs.",
              "A novice necessarily remembers more letters than an expert.",
              "The same label always activates identical knowledge in every reader."
            ],
            "answer": 0,
            "evidence": "only another unfamiliar sequence to a novice",
            "reasons": [
              "Bilgi temeli farklıysa aynı kısaltma aynı işi yapmaz.",
              "Bütün kısaltmalar için evrensel karşılaştırma yok.",
              "Aceminin daha çok harf hatırlaması sonucu çıkmaz.",
              "Bu metnin reddettiği varsayım."
            ]
          },
          {
            "skill": "relation",
            "prompt": "Which teaching action follows from the final paragraph?",
            "options": [
              "Making the connections among pieces clear",
              "Dividing material according to length alone",
              "Using expert abbreviations without introducing their meanings",
              "Judging understanding from whether the label looks familiar"
            ],
            "answer": 0,
            "evidence": "making relationships explicit",
            "reasons": [
              "İlişkileri açıklamak anlamlı birim kurmayı destekler.",
              "Kısa parçalara ayırmak tek başına yeterli değil.",
              "Acemi kısaltmanın anlamını paylaşmayabilir.",
              "Yüzeysel tanıdıklık anlamlı örgütlenmeyi garanti etmez."
            ]
          }
        ],
        "structure": "expertise-example-and-teaching"
      },
      {
        "title": "Getting Used to a Constant Sensation",
        "topic": "Perception",
        "format": "Academic passage",
        "level": "Orta",
        "text": "A person entering a bakery may immediately notice the smell of bread. After remaining inside for a while, the same person may barely notice it, even though fresh bread is still present. This reduction in sensitivity to a continuing stimulus is an example of sensory adaptation. It helps the nervous system devote attention to changes rather than report an unvarying background at full strength.\n\nAdaptation is not the same as concluding that a stimulus has physically disappeared. The odor molecules can remain in the air while the response to them declines. Leaving the bakery and returning later may make the smell noticeable again. The response depends partly on the recent history of stimulation, not simply on the current amount of odor.\n\nDifferent sensory systems adapt in different ways and at different rates. This variation is useful: a system that ignored every constant signal would fail to provide some information the body needs. Adaptation therefore involves selective changes in responsiveness rather than a complete shutdown of sensation. Familiar surroundings can feel quiet or odorless because of how perception operates, not because those surroundings contain no sound or smell.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What changes in the bakery example?",
            "options": [
              "The amount of bread must decline as visitors remain.",
              "The person’s sensitivity to the smell",
              "The odor becomes weaker because the visitor stops breathing it.",
              "The air contains fewer molecules whenever the smell is unnoticed."
            ],
            "answer": 1,
            "evidence": "reduction in sensitivity to a continuing stimulus",
            "reasons": [
              "Taze ekmek hâlâ var; miktar kaybı gerekmez.",
              "Süren uyarana duyarlılık azalıyor.",
              "Uyarana maruz kalma sürerken tepki azalabilir.",
              "Algının azalması fiziksel molekül azalmasını gerektirmez."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Unvarying” in the first paragraph most nearly means",
            "options": [
              "constant",
              "unpleasant",
              "unfamiliar",
              "weak"
            ],
            "answer": 0,
            "evidence": "an unvarying background",
            "reasons": [
              "Değişmeyen arka plan anlamı var.",
              "Hoşluk değerlendirmesi değil.",
              "Tanıdık olmama değil.",
              "Başlangıçta güçlü bir uyaran da sabit olabilir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author mention leaving and returning?",
            "options": [
              "To show that recent sensory experience affects perception",
              "To show that the same odor always produces the same response",
              "To explain why leaving removes all odor molecules from the bakery",
              "To show that a stronger stimulus is required after every absence"
            ],
            "answer": 0,
            "evidence": "recent history of stimulation",
            "reasons": [
              "Aradan sonra yeniden fark etme geçmiş uyarılmanın etkisini gösterir.",
              "Aynı kokuya tepki geçmişe göre değişir.",
              "Kişinin ayrılması havayı kokusuz yapmaz.",
              "Uyaran miktarının mutlaka artması gerekmez."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why would ignoring every constant signal be undesirable?",
            "options": [
              "Some continuing signals still provide necessary information.",
              "Different sensory systems must all become equally insensitive.",
              "The strongest signals are necessarily the least informative.",
              "The value of a signal depends only on how recently it began."
            ],
            "answer": 0,
            "evidence": "some information the body needs",
            "reasons": [
              "Bazı sabit sinyaller bedenin gereksindiği bilgiyi taşır.",
              "Sistemlerin farklı biçim ve hızlarda uyumu anlatılıyor.",
              "Güç ve bilgi için böyle bir ters oran yok.",
              "Seçici tepki yalnız yenilikten daha fazlasını gerektirir."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which statement best summarizes the explanation?",
            "options": [
              "Perception responds to a stimulus and to prior exposure to it.",
              "A familiar environment becomes physically weaker with time.",
              "All sensory systems eventually stop reporting constant stimulation.",
              "Leaving a familiar place prevents sensitivity from recovering."
            ],
            "answer": 0,
            "evidence": "not simply on the current amount of odor",
            "reasons": [
              "Mevcut uyaran kadar önceki maruz kalma da önemlidir.",
              "Fiziksel değişim ile algı değişimi ayrılıyor.",
              "Tam kapanma yerine seçici değişim deniyor.",
              "Geri dönüş kokunun yeniden fark edilmesini sağlayabilir."
            ]
          }
        ],
        "structure": "phenomenon-mechanism-and-limits"
      }
    ]
  },
  {
    "number": 9,
    "topic": "Climate patterns and practical information",
    "words": [
      {
        "title": "Dew Before Sunrise",
        "topic": "Weather",
        "intro": "Water droplets can appear on grass even when no rain has fallen.",
        "body": "During clear nights, exposed surfaces lose heat and sometimes become colder than surrounding air, allowing water vapor nearby to condense. The droplets therefore come from moisture already present in the air rather than from the ground producing new water. A cloudy sky can reduce cooling by returning some energy toward the surface. Dew formation depends on local conditions, which helps explain why a lawn may be wet while a nearby sheltered bench remains dry.",
        "notes": [
          "Clear nights: bulutsuz geceler.",
          "Exposed surfaces: açıkta kalan yüzeyler.",
          "Lose: surfaces çoğul öznesiyle ısı kaybetmek.",
          "And: lose ve become eylemlerini bağlar.",
          "Become: daha soğuk hale gelmeyi anlatır.",
          "Than: colder karşılaştırmasını çevredeki havaya bağlar.",
          "Air: surrounding ile çevredeki hava.",
          "Water vapor: su buharı tamlaması.",
          "Nearby: yakındaki su buharını niteler.",
          "Condense: to sonrasında yoğuşmak fiili."
        ],
        "level": "Orta"
      },
      {
        "title": "Terraces on a Slope",
        "topic": "Agricultural geography",
        "intro": "Farmers sometimes turn a steep hillside into a series of broad steps.",
        "body": "These level terraces slow flowing water and help soil remain on slopes where heavy rain could otherwise wash fertile material away. Walls support each step, while carefully maintained outlets let excess water escape without damaging the structure. Terraces require continuing work because blocked drains or broken walls can concentrate runoff. Their shape also reflects local farming needs. A terrace designed to retain water for rice may operate differently from one intended to keep a dry crop well drained.",
        "notes": [
          "Level terraces: düz basamak tarlalar.",
          "Slow: akan suyu yavaşlatmak.",
          "Water: flowing ile akan su.",
          "Help: slow ile paralel çoğul özne fiili.",
          "Remain: help sonrasında yalın fiil, toprağın kalması.",
          "Slopes: on ile yamaçlarda.",
          "Heavy rain: şiddetli yağış.",
          "Could: olası sürüklenmeyi anlatan yardımcı fiil.",
          "Wash: could sonrasında yalın fiil.",
          "Material: fertile ile verimli toprak malzemesi."
        ],
        "level": "Orta"
      },
      {
        "title": "City Trees in Winter",
        "topic": "Urban climate",
        "intro": "A bare branch does not mean that a tree has stopped affecting its surroundings.",
        "body": "During winter months, deciduous trees allow more sunlight through their open branches while evergreen species continue shading nearby buildings throughout colder weather. This seasonal difference matters when people choose trees for streets and courtyards. Summer shade can lower cooling needs, but winter shade may reduce useful solar warmth. The position of a tree and the direction a window faces therefore matter as much as the simple presence of vegetation beside a building.",
        "notes": [
          "Winter months: kış ayları.",
          "Deciduous trees: yaprak döken ağaçlar.",
          "Allow: trees çoğul öznesinin fiili.",
          "Sunlight: more ile daha fazla güneş ışığı.",
          "Their: dalların bu ağaçlara aitliğini belirtir.",
          "Branches: open ile açık, yapraksız dallar.",
          "Evergreen species: herdem yeşil türler.",
          "Continue: species çoğul öznesinin fiili.",
          "Nearby buildings: yakındaki binalar.",
          "Throughout: soğuk hava süresinin tamamını belirtir."
        ],
        "level": "Orta"
      }
    ],
    "daily": [
      {
        "title": "Museum Audio Guide",
        "topic": "Visitor services",
        "format": "Website notice",
        "level": "Başlangıç",
        "text": "The city museum’s audio guide is now available in a browser; no app installation is needed. Download tracks before entering the underground gallery, where the wireless signal is unreliable. Headphones are required in shared spaces. Printed transcripts can be borrowed free of charge at reception and must be returned before leaving.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What should visitors do before entering the underground gallery?",
            "options": [
              "Install the museum app",
              "Download the audio tracks",
              "Return all printed transcripts",
              "Switch to the gallery’s stronger wireless network"
            ],
            "answer": 1,
            "evidence": "Download tracks before entering the underground gallery",
            "reasons": [
              "Uygulama gerekmediği açık.",
              "Zayıf bağlantı nedeniyle önceden indirme isteniyor.",
              "Metinler çıkıştan önce iade edilecek.",
              "Galeride güçlü ağ yok; bağlantı güvenilmez."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Which visitor can use the guide’s information without listening?",
            "options": [
              "Someone borrowing a printed transcript",
              "Only someone installing a special app",
              "Only someone buying headphones",
              "Someone waiting for reception to close"
            ],
            "answer": 0,
            "evidence": "Printed transcripts can be borrowed free of charge",
            "reasons": [
              "Basılı döküm sesi dinlemeden içeriği sunar.",
              "Uygulama şartı yok.",
              "Kulaklık metin için gerekli değil.",
              "Resepsiyon kapanışını beklemek gerekmez."
            ]
          }
        ]
      },
      {
        "title": "Package Locker Update",
        "topic": "Delivery services",
        "format": "Email",
        "level": "Orta",
        "text": "Subject: Your parcel collection code\nYour parcel is in locker 18 at the south entrance. The code below works for seventy-two hours from this message. If you cannot collect it in time, use the extension link before the code expires; one extra day is free. After expiry, the parcel is moved to the staffed office, where identification is required. Do not share your code publicly. Anyone you trust may collect from the locker using the code, but office collection by another person requires written authorization.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "How can the recipient obtain one extra collection day without a fee?",
            "options": [
              "Request it through the link before expiry",
              "Wait until the parcel reaches the office",
              "Post the code on the public noticeboard",
              "Show identification at the south entrance"
            ],
            "answer": 0,
            "evidence": "use the extension link before the code expires",
            "reasons": [
              "Süre dolmadan bağlantıyla uzatma ücretsiz.",
              "Ofise taşınmayı beklemek uzatma değil.",
              "Kodu açık paylaşmaması isteniyor.",
              "Kimlik ofis teslimine ilişkin."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How do the locker and staffed office procedures differ?",
            "options": [
              "The office accepts only codes, while lockers require identification.",
              "A trusted collector needs only the code at the locker but written authorization at the office.",
              "The locker charges an identification fee.",
              "Only the office allows collection by another person."
            ],
            "answer": 1,
            "evidence": "office collection by another person requires written authorization",
            "reasons": [
              "Kimlik ofiste gerekir; koşullar ters çevrilmiş.",
              "Başkasının teslim şartı konuma göre değişir.",
              "Kimlik ücreti belirtilmiyor.",
              "Dolaptan güvenilen başka kişi kodla alabilir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Where will the parcel be available after an unextended code expires?",
            "options": [
              "In the same locker indefinitely",
              "At the staffed office",
              "At the sender’s home immediately",
              "At the north entrance"
            ],
            "answer": 1,
            "evidence": "After expiry, the parcel is moved to the staffed office",
            "reasons": [
              "Dolapta süresiz tutulmaz.",
              "Süre sonrasında görevli ofise taşınır.",
              "Hemen göndericiye dönme belirtilmiyor.",
              "Kuzey giriş diye yer yok."
            ]
          }
        ]
      },
      {
        "title": "Choose a Walking Tour",
        "topic": "Local events",
        "format": "Tour listing",
        "level": "Orta",
        "text": "SATURDAY WALKS\nHarbor History, 10:00–11:00: paved route, no steps; ends where it begins.\nHill Gardens, 10:30–12:00: several steep stairways; ends at the upper gate, a fifteen-minute walk from the start.\nBoth walks cost $5 and require booking. Children under twelve join free with an adult. Heavy rain cancels both walks; light rain does not.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which tour suits someone who needs a step-free route?",
            "options": [
              "Hill Gardens",
              "Harbor History",
              "Both tours equally",
              "Neither tour"
            ],
            "answer": 1,
            "evidence": "paved route, no steps",
            "reasons": [
              "Hill Gardens dik merdivenler içerir.",
              "Harbor History basamaksızdır.",
              "İki tur fiziksel olarak aynı değil.",
              "Basamaksız seçenek açıkça var."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What extra journey should a Hill Gardens visitor consider?",
            "options": [
              "A walk from the upper gate back toward the starting point",
              "A required boat trip from the harbor",
              "A free bus ride included in every booking",
              "A return journey that is part of the advertised ninety minutes"
            ],
            "answer": 0,
            "evidence": "ends at the upper gate, a fifteen-minute walk from the start",
            "reasons": [
              "Tur başlangıçtan uzakta bittiği için dönüş ayrıca planlanmalı.",
              "Tekne bağlantısı yok.",
              "Otobüs hizmeti belirtilmiyor.",
              "İlan üst kapıda 12.00’de bittiğini söyler; dönüş dahil değil."
            ]
          }
        ]
      },
      {
        "title": "Unexpected Room Change",
        "topic": "Campus communication",
        "format": "Text messages",
        "level": "Orta",
        "text": "Asha: I saw a sign saying our economics seminar moved to Room 204. Is that for today?\nBen: That sign was for last Friday’s workshop. Today’s seminar is still in Room 118.\nAsha: Thanks. I promised to tell Dana, but she is already on her way.\nBen: Message her now. The main entrance is locked after 17:00, so she should use the courtyard entrance. Room 118 is beside it.\nAsha: I will send her a map screenshot rather than the old sign.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Where is today’s economics seminar?",
            "options": [
              "Room 204",
              "Room 118",
              "The main entrance hall",
              "The courtyard outside"
            ],
            "answer": 1,
            "evidence": "Today’s seminar is still in Room 118",
            "reasons": [
              "204 eski atölyenin odası.",
              "Bugünkü seminer 118’de.",
              "Giriş salonu ders yeri değil.",
              "Avlu giriş yolu; seminer dışarıda değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What caused Asha’s confusion?",
            "options": [
              "A sign for an earlier event was still visible.",
              "Dana sent an incorrect map.",
              "The seminar had moved twice that day.",
              "Ben had mistaken the seminar’s subject."
            ],
            "answer": 0,
            "evidence": "That sign was for last Friday’s workshop",
            "reasons": [
              "Görülen duyuru önceki etkinliğe ait.",
              "Harita henüz gönderilmemiş.",
              "Bugün taşınma olmadığı açıklanıyor.",
              "Ben dersin yerini netleştiriyor; konu hatası yok."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why is the courtyard entrance relevant to Dana?",
            "options": [
              "It is the only way to reach the old workshop.",
              "The main entrance will be locked after 17:00.",
              "It leads directly to Room 204.",
              "All maps must be collected there."
            ],
            "answer": 1,
            "evidence": "The main entrance is locked after 17:00",
            "reasons": [
              "Eski atölyeye gitmesi istenmiyor.",
              "Geç saatte ana kapı kapanınca avlu girişi kullanılacak.",
              "118 yanında; 204 değil.",
              "Harita toplama noktası değil."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "A Mountain’s Dry Side",
        "topic": "Climate geography",
        "format": "Academic passage",
        "level": "Orta",
        "text": "A mountain range can divide two regions with very different rainfall. When moist air is forced upward along a slope, it expands and cools. If it cools sufficiently, water vapor condenses into droplets, and some moisture falls as rain or snow. By the time the air crosses the highest ground, it may have lost much of its original water.\n\nOn the far side, descending air is compressed and warms. Warming lowers the relative humidity unless more water vapor is added, so clouds tend to evaporate rather than grow. The result can be a dry region known as a rain shadow. This pattern does not require a mountain to block the movement of air completely. Air crosses the range; the important change is what happens to its temperature and moisture on the journey.\n\nThe contrast is strongest when prevailing winds approach the same slope frequently. A change in seasonal wind direction can alter which side receives the most moisture. Nor is every sheltered valley equally dry: height, distance from the sea, and other local features also matter. The rain-shadow model explains a major tendency, but a detailed climate map still requires attention to the particular landscape.",
        "questions": [
          {
            "skill": "relation",
            "prompt": "What sequence occurs as moist air rises?",
            "options": [
              "It compresses, warms, and then loses water by condensation.",
              "It expands, cools, and may lose moisture as precipitation.",
              "It cools only after descending beyond the highest ground.",
              "It gains moisture as water vapor condenses out of it."
            ],
            "answer": 1,
            "evidence": "it expands and cools",
            "reasons": [
              "Sıkışma ve ısınma alçalma sürecidir; yükselmede soğuma olur.",
              "Yükselme genleşme-soğuma ve olası yağışla ilişkilidir.",
              "Soğuma yamaçta yükseliş sırasında başlar.",
              "Yoğuşup yağışa dönüşen su havadan ayrılır; eklenmez."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What happens to clouds when descending air warms?",
            "options": [
              "They tend to evaporate.",
              "They grow because warming raises relative humidity.",
              "They condense because air is compressed without cooling.",
              "They retain all the moisture lost on the first slope."
            ],
            "answer": 0,
            "evidence": "clouds tend to evaporate rather than grow",
            "reasons": [
              "Ek su buharı olmadan ısınma bağıl nemi düşürüp bulutların buharlaşmasını destekler.",
              "Ek su olmadan ısınma bağıl nemi yükseltmez.",
              "Yoğuşma için burada tersine daha az elverişli koşul oluşur.",
              "İlk yamaçta yağışla kaybedilmiş su geri kazanılmaz."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author state that air crosses the range?",
            "options": [
              "To correct the idea that a rain shadow requires air to be stopped entirely",
              "To argue that both sides receive the same moisture once air crosses",
              "To show that precipitation occurs only after the summit is crossed",
              "To claim that cooling affects clouds but cannot change moisture content"
            ],
            "answer": 0,
            "evidence": "does not require a mountain to block the movement of air completely",
            "reasons": [
              "Model fiziksel tam blokaj değil hava özelliklerinin değişmesidir.",
              "Geçiş iki taraftaki yağışı eşitlemez.",
              "İlk yamaçta da yağış oluşur.",
              "Soğuma ve yağış su kaybına yol açabilir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why could a seasonal wind shift change the rainfall contrast?",
            "options": [
              "It can change which slope the moist air reaches first.",
              "It forces descending air to follow the same cooling path as rising air.",
              "It replaces the effects of height with distance from the sea alone.",
              "It causes previously lost moisture to return whenever wind direction reverses."
            ],
            "answer": 0,
            "evidence": "alter which side receives the most moisture",
            "reasons": [
              "Rüzgâr yönü yükseliş tarafını değiştirebilir.",
              "Alçalan hava genellikle sıkışıp ısınır; süreçler aynı değildir.",
              "Yükseklik etkisinin ortadan kalktığı söylenmez.",
              "Yön değişimi aynı hava kütlesine kayıp suyunu geri vermez."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which statement best represents the author’s position?",
            "options": [
              "A mountain’s sheltered side is always equally dry throughout the year.",
              "Mountain-driven air changes create rainfall contrasts that local conditions can modify.",
              "Prevailing winds matter only where mountains block their passage entirely.",
              "Distance from the sea explains rainfall without considering changes during ascent."
            ],
            "answer": 1,
            "evidence": "a major tendency, but a detailed climate map",
            "reasons": [
              "Mevsimsel rüzgâr ve yerel farklar bu genellemeyi bozar.",
              "Genel mekanizma ve yerel değişkenler birlikte düşünülür.",
              "Tam blokaj gerekmediği açıkça belirtiliyor.",
              "Yükselişteki soğuma temel mekanizmadır; uzaklık tek etken değildir."
            ]
          }
        ],
        "structure": "causal-sequence-and-local-variation"
      },
      {
        "title": "Why Cities Stay Warm After Sunset",
        "topic": "Urban climate",
        "format": "Academic passage",
        "level": "İleri",
        "text": "On a clear evening, an urban center may remain warmer than nearby countryside. The difference is not simply a matter of city air receiving more sunlight during the day. Roads and buildings store heat and release it after sunset. Narrow streets can also reduce how much of the cooler sky a surface faces, limiting the loss of energy by radiation.\n\nVegetation introduces another contrast. Where water is available, evaporation from soil and plants uses energy that would otherwise help warm a surface. A paved district usually offers fewer opportunities for that cooling. Heat released by vehicles and buildings can add to the difference, although its importance varies with season and local activity.\n\nThese mechanisms help explain why a daytime observation cannot automatically predict the warmest neighborhood at night. A shaded street may be comfortable in the afternoon yet cool slowly after dark. Measures intended to reduce heat therefore need to match the time and place of exposure. Planting trees can improve daytime shade, while changing materials or ventilation patterns may address other parts of the problem. There is no single temperature effect that follows merely from labeling an area urban.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "What does the passage emphasize about urban warmth?",
            "options": [
              "It results from several mechanisms whose effects vary by location and time.",
              "It is explained mainly by the daytime shade measured in each street.",
              "It shows that rural and urban materials release stored heat at the same rate.",
              "It requires the same treatment wherever buildings are closely spaced."
            ],
            "answer": 0,
            "evidence": "its importance varies with season and local activity",
            "reasons": [
              "Depolama, radyasyon, buharlaşma ve ek ısı farklı koşullarda etkilidir.",
              "Gündüz gölgesi gece davranışını tek başına açıklamaz.",
              "Gece farkı yavaş salınan kent ısısıyla ilişkilidir.",
              "Önlemler zaman, yer ve mekanizmaya göre değişmelidir."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Why can a narrow street lose less energy by radiation?",
            "options": [
              "Its surfaces have a reduced view of the sky.",
              "Its stored heat escapes more rapidly through nearby building walls.",
              "Its daytime shade prevents heat from entering any building materials.",
              "Its paved surfaces evaporate more water after sunset."
            ],
            "answer": 0,
            "evidence": "reduce how much of the cooler sky a surface faces",
            "reasons": [
              "Gökyüzüne açıklık azalınca radyasyon kaybı sınırlanır.",
              "Metin hızlı kaçış değil yavaş kayıp anlatır.",
              "Gölge tüm ısı depolanmasını engellemez.",
              "Buharlaşma başka mekanizmadır; dar sokakta artışı belirtilmez."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How can evaporation influence surface temperature?",
            "options": [
              "It consumes energy that might otherwise warm the surface.",
              "It keeps energy stored in paving until nighttime.",
              "It cools surfaces only when shade prevents water from evaporating.",
              "It supplies the heat released by buildings and vehicles."
            ],
            "answer": 0,
            "evidence": "uses energy that would otherwise help warm a surface",
            "reasons": [
              "Buharlaşma enerji kullandığı için yüzeye kalan ısınma enerjisi azalır.",
              "Isı depolama ayrı mekanizmadır.",
              "Buharlaşmanın önlenmesi bu soğutmayı sağlamaz.",
              "Atık ısı kaynağı buharlaşma değil insan etkinliğidir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might afternoon comfort be a poor guide to nighttime conditions?",
            "options": [
              "A shaded location can still release stored heat slowly.",
              "A shaded district necessarily contains more vegetation than open land.",
              "The surfaces coolest by day must lose the most heat at night.",
              "The energy used in daytime evaporation returns fully after dark."
            ],
            "answer": 0,
            "evidence": "comfortable in the afternoon yet cool slowly after dark",
            "reasons": [
              "Gündüz gölgesi gece hızlı soğumayı garantilemez.",
              "Gölge binalardan da gelebilir; bitki fazlalığı zorunlu değil.",
              "Metin gündüz rahatlığı ile gece soğumayı ayırıyor.",
              "Buharlaşma enerjisinin gece aynı yere dönmesi iddiası yok."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does the final sentence caution against?",
            "options": [
              "Assuming every urban location has the same temperature response",
              "Distinguishing daytime shade from nighttime heat release",
              "Studying the effects of local building spacing",
              "Matching cooling measures to the period of exposure"
            ],
            "answer": 0,
            "evidence": "no single temperature effect",
            "reasons": [
              "Urban etiketi tek bir sıcaklık davranışı garantilemez.",
              "Bu ayrım metnin desteklediği yaklaşım.",
              "Bina aralıkları mekanizmanın parçası.",
              "Maruz kalma zamanına göre önlem öneriliyor."
            ]
          }
        ],
        "structure": "multiple-causes-and-targeted-responses"
      },
      {
        "title": "Stones Far from Their Source",
        "topic": "Glacial geography",
        "format": "Academic passage",
        "level": "Orta",
        "text": "A large boulder may sit on a plain where the local bedrock is an entirely different kind of rock. Before the role of glaciers was understood, such stones were difficult to explain. Flowing water could move small material, but some isolated blocks seemed too large or too far from a matching source. Glacial transport offered another mechanism.\n\nMoving ice can pick up broken rock and carry it within or beneath a glacier. When the ice melts, the transported material is left behind. A boulder deposited in this way is called an erratic. By matching its rock type with possible source areas, geologists can investigate the direction from which the ice traveled. Several matching boulders provide a stronger clue than a single isolated example.\n\nThe stones do not reveal every detail of a glacier’s journey. A block can be moved again by later ice, and similar rock may occur at more than one location. Other evidence, such as scratches on bedrock and the shape of deposits, helps test a proposed route. Erratics are most useful as parts of a connected geological argument, not as complete maps of former ice movement on their own.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "What puzzle is introduced in the first paragraph?",
            "options": [
              "Why some boulders differ from the rock beneath them",
              "Why all transported stones must have come from the nearest mountain",
              "Why local rock can reveal the exact date of glacier formation",
              "Why small water-carried material is absent from plains"
            ],
            "answer": 0,
            "evidence": "the local bedrock is an entirely different kind of rock",
            "reasons": [
              "Yabancı kaya türünün oraya nasıl geldiği sorundur.",
              "Uzak kaynak sorunu anlatılır; en yakın dağ şartı yok.",
              "Kesin tarih çıkarımı konu değil.",
              "Su küçük malzeme taşıyabilir; yokluğu söylenmiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "When does transported material get left on the ground?",
            "options": [
              "When the ice melts",
              "As soon as the rock enters a moving glacier",
              "Whenever the rock crosses onto different bedrock",
              "Before the ice carries it away from its original source"
            ],
            "answer": 0,
            "evidence": "When the ice melts, the transported material is left behind",
            "reasons": [
              "Buz eriyince yükünü bırakır.",
              "Bu taşınmanın başlangıcı olabilir; bırakma değil.",
              "Kaya türü değişimi bırakmayı zorunlu kılmaz.",
              "Önce taşınır, sonra bırakılır."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why examine several matching boulders rather than one?",
            "options": [
              "A repeated pattern strengthens an interpretation of the transport direction.",
              "Several stones establish that every glacier followed the same route.",
              "Only groups of boulders can be matched with a rock type.",
              "Matching stones prove that later ice never moved them again."
            ],
            "answer": 0,
            "evidence": "Several matching boulders provide a stronger clue",
            "reasons": [
              "Birden çok uyumlu örnek ortak yön açıklamasını güçlendirir.",
              "Bütün buzullar için tek yol iddiası yok.",
              "Tek taş da tanımlanabilir.",
              "Sonraki buz hareketi olası sınırlardan biridir."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Source” in the first paragraph most nearly means",
            "options": [
              "place of origin",
              "estimated size",
              "time of melting",
              "surface marking"
            ],
            "answer": 0,
            "evidence": "far from a matching source",
            "reasons": [
              "Taş türünün geldiği yer kastediliyor.",
              "Boyut değil köken.",
              "Zaman değil yer.",
              "Çizikler sonraki paragrafta başka kanıt."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How does the final paragraph develop the explanation?",
            "options": [
              "It limits what boulders alone can establish and adds supporting evidence.",
              "It replaces transport direction with transport distance as the only useful question.",
              "It shows that matching source rocks removes uncertainty about later movement.",
              "It argues that scratches contradict any evidence from the boulders."
            ],
            "answer": 0,
            "evidence": "Other evidence, such as scratches on bedrock",
            "reasons": [
              "Tek kanıtın sınırlarını ve tamamlayıcı kanıtları gösterir.",
              "Yön sorusu korunur; yalnız uzaklığa indirgenmez.",
              "Eşleşme sonraki taşıma ihtimalini kaldırmaz.",
              "Çizikler çelişmek zorunda değil; önerilen yolu sınamaya yardımcıdır."
            ]
          }
        ],
        "structure": "anomaly-transport-and-corroboration"
      }
    ]
  },
  {
    "number": 10,
    "topic": "Reading traces of the past and current instructions",
    "words": [
      {
        "title": "Names on a Landscape",
        "topic": "Historical geography",
        "intro": "Place names sometimes preserve information that is no longer obvious in a landscape.",
        "body": "An older name may describe former vegetation or refer to activities that disappeared when settlements expanded across surrounding fields and wetlands. Later residents can continue using the name without knowing its original meaning. Historians compare old spellings, maps, and written records before proposing an explanation. Similar sounding names do not always share the same origin. A convincing interpretation must account for the language used at the time rather than depend only on modern pronunciation.",
        "notes": [
          "Older name: daha eski bir yer adı.",
          "May: olası betimlemeyi anlatan yardımcı fiil.",
          "Former vegetation: geçmişteki bitki örtüsü.",
          "Or: describe ile refer eylemlerini seçenekli bağlar.",
          "To: refer to, gönderme yapmak kalıbı.",
          "That: activities için ilgi cümlesi başlatır.",
          "When: yerleşimlerin büyüdüğü zamanı bağlar.",
          "Expanded: settlements çoğul öznesinin geçmiş zaman fiili.",
          "Surrounding fields: çevredeki tarlalar.",
          "And: fields ile wetlands isimlerini bağlar."
        ],
        "level": "Orta"
      },
      {
        "title": "A Pot Repaired Twice",
        "topic": "Material history",
        "intro": "A repaired object can reveal choices that a perfect object leaves hidden.",
        "body": "Small drilled holes beside broken edges sometimes show where owners tied pottery fragments together after damage instead of discarding useful vessels. Such repairs may indicate that replacement was difficult or that the vessel held special value. They do not automatically prove poverty, because a cherished object could be repaired even when new pottery was available. Archaeologists examine the location of repairs and signs of later use to understand what happened after the first break.",
        "notes": [
          "Drilled holes: delinmiş delikler.",
          "Beside: kırık kenarların yanındaki konumu gösterir.",
          "Edges: broken ile kırık kenarlar.",
          "Show: holes çoğul öznesinin fiili.",
          "Owners: tied fiilinin öznesi.",
          "Pottery fragments: seramik parçaları.",
          "Together: parçaların birlikte bağlanmasını belirtir.",
          "Damage: after sonrasında hasar olayı.",
          "Of: instead of kalıbının parçası.",
          "Useful vessels: işe yarayan kaplar."
        ],
        "level": "Orta"
      },
      {
        "title": "Recorded Voices",
        "topic": "Historical sources",
        "intro": "A recorded interview preserves a personal account rather than a complete view of an event.",
        "body": "Speakers select details through memory and explain experiences using ideas that developed after the events they describe in their own words. This does not make the recording worthless. The account can reveal how a person understood an experience and how that understanding changed. Historians compare interviews with other records while also examining the questions asked. An interviewer who interrupts or suggests an answer can shape the story that later listeners hear.",
        "notes": [
          "Select details: ayrıntıları seçmek.",
          "Through: memory ile hafıza aracılığı.",
          "And: select ve explain fiillerini bağlar.",
          "Experiences: explain fiilinin nesnesi.",
          "Ideas: using sonrasında kullanılan fikirler.",
          "Developed: ideas için ilgi cümlesinin geçmiş fiili.",
          "The: anlatılmış belirli events ismini tanıtır.",
          "They: konuşmacılara gönderme yapan özne zamiri.",
          "In: in their own words, kendi sözleriyle kalıbı.",
          "Own: konuşmacıların kendi sözlerini vurgular."
        ],
        "level": "Orta"
      }
    ],
    "daily": [
      {
        "title": "Application File Names",
        "topic": "Student grants",
        "format": "Submission instruction",
        "level": "Orta",
        "text": "Submit your travel-grant application as one PDF named with your student number. Do not put your name in the file name: reviewers receive anonymized files. The PDF must include the proposal and budget. Your supervisor sends the supporting letter separately through their staff account. Replacing your PDF before the deadline is allowed; the system keeps only the latest version.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which document must be submitted separately from the applicant’s PDF?",
            "options": [
              "The project proposal",
              "The planned travel budget",
              "The supervisor’s supporting letter",
              "The proposal and budget together"
            ],
            "answer": 2,
            "evidence": "Your supervisor sends the supporting letter separately",
            "reasons": [
              "Öneri başvuranın PDF dosyasında olmalı.",
              "Bütçe de aynı PDF dosyasına eklenmeli.",
              "Danışman mektubu ayrı personel hesabından gönderilir.",
              "Öneri ve bütçe birlikte başvuranın PDF dosyasında bulunur."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why is the applicant’s name excluded from the file name?",
            "options": [
              "To allow anonymous review",
              "To prevent files from being replaced",
              "To send the budget to a different department",
              "To identify the supervisor’s staff account"
            ],
            "answer": 0,
            "evidence": "reviewers receive anonymized files",
            "reasons": [
              "Değerlendiriciler kimliksiz dosya alır.",
              "Son tarihe kadar değişim serbest.",
              "Bütçe ayrılmıyor.",
              "Danışman hesabını tanımlama amacı değil."
            ]
          }
        ]
      },
      {
        "title": "Cafe Reuse Scheme",
        "topic": "Local services",
        "format": "Receipt and notice",
        "level": "Orta",
        "text": "GREEN CUP CAFE\nCoffee: $3.20\nReusable cup deposit: $2.00\nTotal: $5.20\nBring this cup back within thirty days to recover the deposit. A receipt is not needed; the code on the base identifies our cups. Cups returned after thirty days can still be reused, but the deposit is no longer refundable. Please return the lid as well. Any branch of Green Cup Cafe accepts returns, even if you bought the drink elsewhere in the chain.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What identifies a cup as eligible for the scheme?",
            "options": [
              "The customer’s payment card",
              "A code on the bottom of the cup",
              "The drink written on the receipt",
              "The branch manager’s signature"
            ],
            "answer": 1,
            "evidence": "the code on the base identifies our cups",
            "reasons": [
              "Kart kontrolü belirtilmiyor.",
              "Tabandaki kod kafenin bardağını tanımlar.",
              "Makbuz gerekli değil.",
              "İmza gerekmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A cup is returned after forty days. What does the notice allow?",
            "options": [
              "A refund of both coffee and deposit",
              "Reuse of the cup without a deposit refund",
              "A deposit refund only at the original branch",
              "A refund if the receipt has been kept"
            ],
            "answer": 1,
            "evidence": "still be reused, but the deposit is no longer refundable",
            "reasons": [
              "Kahve ücreti zaten iade konusu değil.",
              "Otuz günden sonra tekrar kullanım var, depozito iadesi yok.",
              "Şube farkı süreyi değiştirmiyor.",
              "Makbuz süre sınırını kaldırmaz."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Where can an eligible cup be returned?",
            "options": [
              "Only where the drink was bought",
              "Only at the main branch",
              "At any branch in the chain",
              "At any cafe selling reusable cups"
            ],
            "answer": 2,
            "evidence": "Any branch of Green Cup Cafe accepts returns",
            "reasons": [
              "Alınan şubeyle sınırlı değil.",
              "Merkez şube şartı yok.",
              "Zincirin bütün şubeleri kabul eder.",
              "Başka kafeler bu zincirin parçası olmayabilir."
            ]
          }
        ]
      },
      {
        "title": "Photographing the Exhibition",
        "topic": "Museum policy",
        "format": "Entrance sign",
        "level": "Başlangıç",
        "text": "Photography is welcome in the permanent galleries without flash. In the temporary exhibition, objects marked with a camera symbol may be photographed; all other objects may not. Tripods require advance permission in every gallery. These rules protect borrowed objects and keep walkways clear.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which temporary-exhibition objects may visitors photograph?",
            "options": [
              "All objects without using flash",
              "Only objects carrying a camera symbol",
              "Only objects standing near a walkway",
              "All borrowed objects"
            ],
            "answer": 1,
            "evidence": "objects marked with a camera symbol may be photographed",
            "reasons": [
              "Kalıcı galeri kuralını geçici sergiye taşıyor.",
              "Geçici sergide kamera işareti olanlar izinli.",
              "Konum izin ölçütü değil.",
              "Ödünç eserlerin tümüne izin verilmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What does a visitor need before using a tripod in a permanent gallery?",
            "options": [
              "An object label with a camera symbol",
              "Advance permission",
              "A ticket for the temporary exhibition",
              "Proof that the object is not borrowed"
            ],
            "answer": 1,
            "evidence": "Tripods require advance permission in every gallery",
            "reasons": [
              "Sembol nesne fotoğrafına ilişkin; tripod izni ayrı.",
              "Every gallery kalıcı galeriyi de kapsar.",
              "Geçici sergi bileti koşul değil.",
              "Eserin kaynağı tripod şartını kaldırmaz."
            ]
          }
        ]
      },
      {
        "title": "Workshop Waiting List",
        "topic": "Community education",
        "format": "Email",
        "level": "Orta",
        "text": "Dear Sam, a place has opened in Tuesday’s bicycle-maintenance workshop. Reply by 16:00 tomorrow if you want it. Payment is due only after we confirm your reply. If we do not hear from you by then, we will offer the place to the next person on the waiting list. Your place in Thursday’s introductory session will remain reserved unless you specifically ask to cancel it; accepting Tuesday’s place does not transfer or remove that booking. Both sessions cover basic repairs, but Tuesday also includes supervised practice on your own bicycle.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What must Sam do first to claim Tuesday’s place?",
            "options": [
              "Pay before replying",
              "Reply by tomorrow at 16:00",
              "Cancel Thursday’s session automatically",
              "Bring a bicycle to the office today"
            ],
            "answer": 1,
            "evidence": "Reply by 16:00 tomorrow if you want it",
            "reasons": [
              "Ödeme onaydan sonra isteniyor.",
              "İlk adım belirtilen zamana kadar yanıt.",
              "Perşembe rezervasyonu kendiliğinden iptal olmaz.",
              "Bugün bisiklet getirme koşulu yok."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What happens if Sam accepts Tuesday but says nothing about Thursday?",
            "options": [
              "Both bookings remain in place.",
              "Thursday is automatically canceled.",
              "Tuesday replaces Thursday at no extra step.",
              "Both places go to the next person."
            ],
            "answer": 0,
            "evidence": "will remain reserved unless you specifically ask to cancel it",
            "reasons": [
              "Açık iptal talebi olmadıkça Perşembe de korunur.",
              "Otomatik iptal özellikle reddediliyor.",
              "Transfer sayılmadığı belirtiliyor.",
              "Zamanında kabul verilirse iki yer de kaybedilmez."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How does Tuesday’s workshop differ from Thursday’s?",
            "options": [
              "Only Thursday covers basic repairs.",
              "Tuesday adds guided work on the participant’s bicycle.",
              "Only Tuesday requires a waiting list reply from all enrolled students.",
              "Thursday includes practice while Tuesday is theory only."
            ],
            "answer": 1,
            "evidence": "Tuesday also includes supervised practice on your own bicycle",
            "reasons": [
              "İkisi de temel onarımları kapsar.",
              "Salı kişinin kendi bisikletinde gözetimli uygulama ekler.",
              "Mesaj yalnız Sam’e açılan yerin yanıtını sorar.",
              "Uygulamanın hangi gün olduğu ters çevrilmiş."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "What a Rubbish Heap Can Tell",
        "topic": "Archaeology",
        "format": "Academic passage",
        "level": "Orta",
        "text": "Objects discarded as rubbish can become valuable evidence centuries later. A mound containing shells, animal bones, broken tools, and ash is often called a midden. Unlike a carefully displayed possession, refuse can record repeated ordinary activities. Its contents may reveal what people ate, which materials they worked, and how those practices changed.\n\nYet a midden is not a complete menu of ancient life. Some materials survive burial better than others. Shells may remain after delicate plant remains have disappeared. Food preparation can also take place away from the place where it is eaten, so bones in one heap may represent processing rather than local meals. The absence of a particular item is therefore weaker evidence than it first appears.\n\nArchaeologists strengthen an interpretation by examining several kinds of traces together. A concentration of fish bones beside cutting tools suggests something different from isolated bones scattered across a settlement. The layers within a heap can also distinguish activities separated in time. What looks like a single pile may be the accumulated result of many episodes. Context turns discarded fragments into evidence; the fragments do not explain their own history simply by surviving.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What characteristic makes refuse informative about ordinary life?",
            "options": [
              "It can reflect activities repeated over time.",
              "It preserves only objects selected for long-term storage.",
              "It reflects the original frequency of every material equally.",
              "It records the final meal at a site more clearly than earlier use."
            ],
            "answer": 0,
            "evidence": "record repeated ordinary activities",
            "reasons": [
              "Gündelik tekrarlanan faaliyetlerin izi birikebilir.",
              "Özel saklama değil atık birikimi söz konusu.",
              "Korunma farkları ham sıklık yorumunu sınırlar.",
              "Birçok dönem birikimi olabilir; son öğün ayrıcalığı yok."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why does finding no plant remains fail to prove that plants were never eaten?",
            "options": [
              "Plant material may not have survived burial.",
              "All plant food must have been processed beside the heap.",
              "The presence of shells establishes that plants were unavailable.",
              "The missing remains date every meal to the same period."
            ],
            "answer": 0,
            "evidence": "delicate plant remains have disappeared",
            "reasons": [
              "Korunma farkı yokluğu açıklayabilir.",
              "Yerinde işleme kanıtı yok; ayrıca yokluğu açıklamaz.",
              "Kabuk varlığı bitki bulunmadığını kanıtlamaz.",
              "Yokluk ortak tarih vermez."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How can a processing area complicate interpretation of bones?",
            "options": [
              "The bones may reflect preparation rather than meals eaten there.",
              "Food preparation guarantees that every bone remains at the meal location.",
              "Bones and cutting tools must belong to separate periods whenever found together.",
              "A processing heap reveals which foods were eaten only outside the settlement."
            ],
            "answer": 0,
            "evidence": "processing rather than local meals",
            "reasons": [
              "Hazırlama ile yeme yeri ayrılabilir.",
              "Metin işleme ve yeme yerlerinin ayrılabileceğini söylüyor.",
              "Bir aradalık farklı zamanları zorunlu kılmaz; tabakalar incelenir.",
              "Yemeklerin yalnız dışarıda yenmesi sonucu çıkmaz."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Accumulated” in the last paragraph most nearly means",
            "options": [
              "built up gradually",
              "deliberately hidden",
              "fully identified",
              "carefully repaired"
            ],
            "answer": 0,
            "evidence": "the accumulated result of many episodes",
            "reasons": [
              "Birçok olayın zamanla birikmesi anlamında.",
              "Gizleme amacı anlatılmıyor.",
              "Bütün kalıntıların tanımlanması değil.",
              "Tamir değil birikme."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What is the author’s main argument?",
            "options": [
              "Rubbish can reveal past life when preservation and context are considered.",
              "The most durable remains supply a complete picture of an ancient diet.",
              "Different materials should be counted without considering where they were found.",
              "A heap’s contents are best treated as the remains of one shared activity."
            ],
            "answer": 0,
            "evidence": "Context turns discarded fragments into evidence",
            "reasons": [
              "Kanıtın gücü korunma ve bağlamla birlikte ortaya çıkar.",
              "Dayanıklı olanların aşırı temsili tam menü sağlamaz.",
              "Konum ve başka bulgular birlikte önemlidir.",
              "Birçok ayrı olayın birikimi olabilir."
            ]
          }
        ],
        "structure": "evidence-preservation-and-context"
      },
      {
        "title": "Reading Layers Without Confusing Dates",
        "topic": "Archaeological methods",
        "format": "Academic passage",
        "level": "İleri",
        "text": "At an undisturbed site, material deposited later generally lies above material deposited earlier. Archaeologists use this principle to establish a relative sequence. A lower layer can be older than an upper layer even when neither has an exact calendar date. Relative order and absolute age answer different questions.\n\nThe difficulty is recognizing disturbance. A later pit may cut through earlier deposits, placing young material deep below the surface. Its depth alone does not make its contents ancient. The edge of the cut and the material filling it must be distinguished from the layers through which it passes. Burrowing animals and tree roots can also move individual objects without mixing an entire layer.\n\nAn artifact may introduce another kind of delay. A coin could circulate for decades before being lost, so its manufacturing date does not necessarily date the moment of burial. It can establish that the deposit was not formed before the coin existed, but later deposition remains possible. A reliable chronology combines the physical relationships among layers with the histories of the objects inside them. Simply measuring how far down an object lies cannot replace that reasoning.",
        "questions": [
          {
            "skill": "relation",
            "prompt": "How does relative sequence differ from absolute age?",
            "options": [
              "It establishes earlier and later relationships without necessarily giving calendar dates.",
              "It assigns each layer a date from the average age of its objects.",
              "It gives the same kind of date but with less precise measurement.",
              "It dates buried objects without using their relationships to other deposits."
            ],
            "answer": 0,
            "evidence": "even when neither has an exact calendar date",
            "reasons": [
              "Göreli sıra kesin yıl olmadan kurulabilir.",
              "Nesnelerin ortalaması burada göreli sıralamanın tanımı değil.",
              "Ayrım yalnız ölçüm hassasiyeti değil sorulan sorunun türüdür.",
              "Tabakalarla ilişkiler göreli yöntemin temelidir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author describe a pit cutting through earlier deposits?",
            "options": [
              "To show why depth alone can give a false impression of age",
              "To show that a pit’s filling must be older than all the layers it crosses",
              "To explain why later material cannot reach deeply buried deposits",
              "To argue that every object in the same depth belongs to the same event"
            ],
            "answer": 0,
            "evidence": "Its depth alone does not make its contents ancient",
            "reasons": [
              "Sonradan açılan çukur genç malzemeyi derine taşır.",
              "Çukur daha sonraysa dolgusu eski tabakaların altında olsa da genç olabilir.",
              "Çukur bu ulaşımın örneğidir.",
              "Derinlik ortak zaman garantisi değildir."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Which additional process can move individual objects?",
            "options": [
              "Animal burrowing",
              "The circulation of a coin before burial",
              "The gradual deposition of an undisturbed upper layer",
              "Comparison of dates from nearby deposits"
            ],
            "answer": 0,
            "evidence": "Burrowing animals and tree roots",
            "reasons": [
              "Hayvan kazıları tekil nesneleri yerinden oynatabilir.",
              "Gömülme öncesi dolaşım tabaka içindeki taşıma değildir.",
              "Bozulmamış üst birikim tek nesne oynatma örneği değil.",
              "Tarih karşılaştırması fiziksel hareket yapmaz."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A coin was made in year 200. What can its presence establish about its deposit?",
            "options": [
              "The deposit must have formed exactly in year 200.",
              "The deposit cannot predate the coin’s manufacture.",
              "The coin must have been lost before year 200.",
              "The deposit is necessarily older than every neighboring layer."
            ],
            "answer": 1,
            "evidence": "the deposit was not formed before the coin existed",
            "reasons": [
              "Dolaşım yıllarca sürmüş olabilir.",
              "Nesne var olmadan onu içeren birikim oluşamaz.",
              "Üretilmeden kaybolamaz.",
              "Komşu tabakaların hepsiyle yaş ilişkisi buradan çıkmaz."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What approach does the passage recommend for establishing chronology?",
            "options": [
              "Combining depositional relationships with artifact histories",
              "Taking each object’s manufacturing date as its burial date",
              "Using depth to resolve uncertainty when signs of a later cut are present",
              "Assigning all material crossed by a pit the same age as its filling"
            ],
            "answer": 0,
            "evidence": "combines the physical relationships among layers with the histories",
            "reasons": [
              "Tabaka ilişkileri ve nesne yaşamı birlikte okunmalı.",
              "Üretimle gömülme arasında zaman farkı olabilir.",
              "Kesik işaretleri salt derinliğe güvenmemeyi gerektirir.",
              "Kesilen eski tabakalar dolgunun çağdaşı sayılmaz."
            ]
          }
        ],
        "structure": "relative-order-and-cross-cutting"
      },
      {
        "title": "Tiny Grains and Ancient Fields",
        "topic": "Environmental archaeology",
        "format": "Academic passage",
        "level": "İleri",
        "text": "Pollen grains can survive in waterlogged sediments long after the plants that produced them have vanished. Because different plants produce grains with recognizable features, a sample can provide clues about former vegetation. A sequence of samples from successive layers can reveal change rather than merely describe one moment.\n\nInterpreting the proportions requires care. Some plants release enormous quantities of pollen that travel far on the wind. Others produce less pollen or depend on insects to carry it. The percentage of a grain type in a sample is therefore not a simple percentage of the surrounding land occupied by that plant. Distance, production, and preservation influence the mixture that reaches the sediment.\n\nSuppose tree pollen declines while pollen associated with open ground increases. Forest clearance is one possible explanation, but a climatic shift could also favor a more open landscape. Charcoal fragments and traces of cultivated plants may help distinguish human activity from other changes. Pollen evidence is especially useful when combined with these independent indicators. Its strength lies in extending the view beyond surviving buildings and tools, while its limits prevent a direct translation from grain counts to an exact map of past land use.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why are samples taken from successive layers?",
            "options": [
              "To track vegetation changes over time",
              "To make the different grain types equally abundant",
              "To prevent distant pollen from entering the oldest sample",
              "To identify a single mixture that can represent every period"
            ],
            "answer": 0,
            "evidence": "reveal change rather than merely describe one moment",
            "reasons": [
              "Ardışık örnekler zaman içindeki değişimi gösterir.",
              "Örnekleme doğal bollukları eşitlemez.",
              "Uzak polen zaten geçmişte birikmiş olabilir.",
              "Tek karışım değil zaman dizisi amaçlanır."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Why may pollen proportions differ from local vegetation proportions?",
            "options": [
              "Plants differ in pollen production and dispersal.",
              "Pollen percentages reproduce land-cover percentages without adjustment.",
              "All insect-carried pollen reaches lakes more easily than wind-carried pollen.",
              "Waterlogged conditions preserve only grains from nearby trees."
            ],
            "answer": 0,
            "evidence": "Distance, production, and preservation influence the mixture",
            "reasons": [
              "Üretim ve taşınma karışımı etkiler.",
              "Metin doğrudan yüzde eşitliğini reddeder.",
              "Böcek-rüzgâr arasında böyle evrensel sıralama verilmiyor.",
              "Korunma yakın ağaçlarla sınırlandırılmıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What follows from a decline in tree pollen alone?",
            "options": [
              "It identifies human forest clearance more securely than any other evidence.",
              "It is compatible with more than one explanation.",
              "It establishes that every open-ground plant was cultivated.",
              "It shows that pollen preservation was identical across the sequence."
            ],
            "answer": 1,
            "evidence": "a climatic shift could also favor a more open landscape",
            "reasons": [
              "İklim alternatifi nedeniyle tek başına kesinlik sağlamaz.",
              "İnsan etkisi ve iklim gibi birden çok açıklama mümkündür.",
              "Açık alan bitkileri tarım bitkisi olmak zorunda değil.",
              "Ağaç polenindeki düşüş korunma eşitliği kanıtı değildir."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How can charcoal and cultivated-plant traces contribute?",
            "options": [
              "They provide additional evidence for evaluating human involvement.",
              "They make percentages of tree pollen equal to former forest cover.",
              "They establish that vegetation changes occurred in a single season.",
              "They remove the need to consider climatic explanations at every site."
            ],
            "answer": 0,
            "evidence": "help distinguish human activity from other changes",
            "reasons": [
              "Bağımsız göstergeler insan etkinliğini tartmayı sağlar.",
              "Polen yüzdesi ile arazi yüzdesi eşitliği yine kurulamaz.",
              "Kesin mevsim süresi vermezler.",
              "İklim her yerde otomatik dışlanamaz."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Indicators” in the final paragraph most nearly means",
            "options": [
              "signs used as evidence",
              "tools used to plant crops",
              "boundaries drawn on maps",
              "calculations of total land area"
            ],
            "answer": 0,
            "evidence": "these independent indicators",
            "reasons": [
              "Diğer bağımsız kanıt işaretleri kastediliyor.",
              "Çiftçilik aleti değil.",
              "Harita çizgisi değil.",
              "Kesin alan hesapları özellikle sınırlanıyor."
            ]
          }
        ],
        "structure": "proxy-bias-and-competing-explanations"
      }
    ]
  }
];
