// Original independent passages; manually reviewed options and explanations.
export const readingFormsA=[
  {
    "number": 1,
    "topic": "Records, rotating worlds, and animal messages",
    "words": [
      {
        "title": "Ink That Lasts",
        "topic": "Ink That Lasts",
        "level": "Orta",
        "intro": "Different writing surfaces require different kinds of ink.",
        "body": "Early scribes mixed dark particles with liquids that carried them across smooth surfaces. These particles remained after the liquid dried, leaving marks visible to later readers. However, inks could also damage the material beneath them. Some mixtures slowly weakened paper, especially under damp conditions. Conservators therefore study both the writing and its support before choosing how to store an old document. Preserving the words requires protecting the entire object, not simply keeping its surface clean.",
        "notes": [
          "Scribes: yazıyı yazan kişiler, çoğul özne.",
          "Dark particles: koyu renkli parçacıklar.",
          "With liquids: karışımın diğer bileşeni.",
          "That carried: sıvıları tanımlayan yan cümle.",
          "Them: parçacıklara gönderme yapar.",
          "Smooth surfaces: yazı yüzeyinin niteliği.",
          "These: önceki koyu parçacıklara gönderme yapan işaret sıfatı.",
          "Remained: particles çoğul öznesiyle kuruma sonrası kalmayı anlatır.",
          "The: daha önce belirtilen sıvıyı tanımlar.",
          "Dried: sıvının kurumasını bildiren geçmiş zaman fiili."
        ]
      },
      {
        "title": "Shadows as Clocks",
        "topic": "Shadows as Clocks",
        "level": "Orta",
        "intro": "A shadow can reveal the passage of time without any moving machinery.",
        "body": "Its position changes because our planet turns steadily beneath the Sun. Observers can mark these changing positions around upright poles. During daylight, the shadow moves across those marks in an orderly sequence. Yet the spacing depends on location and season, so copying one dial onto another site may give incorrect readings. Early clock makers needed local knowledge as well as careful construction. Clouds also limited the usefulness of such devices, since their operation required direct sunlight.",
        "notes": [
          "Position: gölgenin konumunu belirtir.",
          "Because: değişimin nedenini başlatır.",
          "Planet: turns fiilinin öznesidir.",
          "Steadily: dönüşün düzenliliğini anlatır.",
          "The Sun: ışığın kaynağı.",
          "Observers: can mark yapısının çoğul öznesi.",
          "Mark: can yardımcısından sonra yalın fiil.",
          "Changing: positions sözcüğünü niteleyen ortaç.",
          "Around: işaretlerin direkler çevresindeki konumunu bağlar.",
          "Poles: upright sıfatıyla nitelenen çoğul direkler."
        ]
      },
      {
        "title": "Reading Animal Tracks",
        "topic": "Reading Animal Tracks",
        "level": "Orta",
        "intro": "Tracks can remain useful long after an animal has left an area.",
        "body": "Their shapes sometimes identify which species passed through soft ground during recent hours. However, several animals produce similar impressions, making identification difficult without additional clues. The distance between prints can suggest whether the animal walked or ran. Overlapping tracks may reveal which visitor arrived later, although wind and rain can erase parts of the record. A tracker combines these details rather than relying on one isolated mark. The surrounding landscape also helps explain where an animal might have traveled.",
        "notes": [
          "Shapes: their ile çoğul izlerin biçimi.",
          "Identify: sometimes sonrasında ana fiil.",
          "Species: which sözcüğüyle seçilen hayvan türü.",
          "Through: hareketin geçtiği ortamı bağlar.",
          "Ground: soft sıfatıyla nitelenir.",
          "Recent: hours sözcüğünü niteler.",
          "However: benzer izlere geçişte karşıtlık.",
          "Animals: produce fiilinin çoğul öznesi.",
          "Similar: impressions sözcüğünün sıfatı.",
          "Making: benzerliğin sonucunu bağlar."
        ]
      }
    ],
    "daily": [
      {
        "title": "A Repair, Not a Replacement",
        "topic": "A Repair, Not a Replacement",
        "format": "Service receipt",
        "level": "Orta",
        "text": "Riverside Cycle Service\nJob 418: Rear brake cable replaced; front brake adjusted. Total paid: $24. The worn rear tire was inspected but not replaced. Please arrange a separate appointment if you want a new tire fitted. Keep this receipt: cable adjustments are free for thirty days after this repair.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which item was actually replaced?",
            "options": [
              "The rear tire",
              "The front brake",
              "The rear brake cable",
              "Both brake cables"
            ],
            "answer": 2,
            "evidence": "Rear brake cable replaced",
            "reasons": [
              "Lastik yalnız incelendi.",
              "Ön fren ayarlandı, değişmedi.",
              "Fişte değişen arka fren teli.",
              "İki telin değiştiği yazmıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might the customer need the receipt later?",
            "options": [
              "To obtain a free cable adjustment",
              "To reserve a bicycle for thirty days",
              "To receive a refund for the tire",
              "To collect a replacement front brake"
            ],
            "answer": 0,
            "evidence": "cable adjustments are free for thirty days",
            "reasons": [
              "Ücretsiz ayarda hizmetin tarihini kanıtlar.",
              "Bisiklet rezervasyonu yok.",
              "Lastik satın alınmadı.",
              "Ön fren değişimi vaat edilmiyor."
            ]
          }
        ]
      },
      {
        "title": "The Changed Collection Point",
        "topic": "The Changed Collection Point",
        "format": "Email",
        "level": "Orta",
        "text": "Subject: Your reserved books\nDear Mara,\nTwo of your three requested books are ready. Because the main library entrance is being repaired, collect them from the temporary desk in the adjoining gallery. The gallery closes at 5 p.m., one hour before the library. Your third book is still on loan; we will send another message when it arrives. Please do not make a second reservation for that title, as this would place you at the end of a new queue.\nCirculation Team",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "What is the main reason for this email?",
            "options": [
              "To cancel all of Mara’s reservations",
              "To explain how Mara can collect available books",
              "To invite Mara to a gallery exhibition",
              "To request the immediate return of a borrowed book"
            ],
            "answer": 1,
            "evidence": "Two of your three requested books are ready.",
            "reasons": [
              "İki kitap hazır, iptal yok.",
              "Hazır kitapların teslim yolunu açıklıyor.",
              "Galeri teslim noktası olarak geçiyor.",
              "Mara’dan iade istenmiyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "When does the temporary collection desk close?",
            "options": [
              "At 4 p.m.",
              "At 5 p.m.",
              "At 6 p.m.",
              "After the third book arrives"
            ],
            "answer": 1,
            "evidence": "The gallery closes at 5 p.m.",
            "reasons": [
              "Dört için bilgi yok.",
              "Masa galeride; kapanış beş.",
              "Altı kütüphanenin kapanışı.",
              "Geliş tarihi masa saatini belirlemiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What would a second reservation probably do?",
            "options": [
              "Bring the third book back sooner",
              "Extend the gallery’s opening hours",
              "Reduce Mara’s priority for the third book",
              "Allow Mara to keep all three books longer"
            ],
            "answer": 2,
            "evidence": "place you at the end of a new queue",
            "reasons": [
              "Hızlandırmak yerine yeni sıra oluşturur.",
              "Çalışma saatleriyle ilişkisi yok.",
              "Sıranın sonuna geçmek önceliği düşürür.",
              "Ödünç süresi hakkında bilgi yok."
            ]
          }
        ]
      },
      {
        "title": "A Flexible Lunch Subscription",
        "topic": "A Flexible Lunch Subscription",
        "format": "Advertisement",
        "level": "Başlangıç",
        "text": "Lunch Loop delivers vegetarian lunches to offices. Choose three or five deliveries each week. Orders for the following week close on Thursday at noon. Skip any week without losing your subscription, but register the skip before that deadline. We supply reusable containers and collect them with your next delivery. Deliveries to private homes are not currently available.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What must a subscriber do to skip next week?",
            "options": [
              "Return every container on Monday",
              "Notify the company before Thursday noon",
              "Cancel the entire subscription",
              "Choose five deliveries instead of three"
            ],
            "answer": 1,
            "evidence": "register the skip before that deadline",
            "reasons": [
              "Kap iadesi atlama koşulu değil.",
              "Önceki cümledeki son tarih perşembe öğlen.",
              "Abonelik kaybedilmeden atlanabilir.",
              "Paket sayısını değiştirmek gerekmiyor."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which service is NOT offered?",
            "options": [
              "Office delivery",
              "Vegetarian meals",
              "Container collection",
              "Delivery to private residences"
            ],
            "answer": 3,
            "evidence": "Deliveries to private homes are not currently available.",
            "reasons": [
              "Ofis teslimatı açıkça var.",
              "Yemekler vejetaryen.",
              "Kaplar sonraki teslimatta alınıyor.",
              "Ev teslimatı şu anda sunulmuyor."
            ]
          }
        ]
      },
      {
        "title": "Who Has the Original File?",
        "topic": "Who Has the Original File?",
        "format": "Text-message chain",
        "level": "Orta",
        "text": "Nora: The poster looks blurred when I enlarge it. Did you send the photograph or a screenshot?\nEmil: A screenshot. The original is on my laptop, which I left at home.\nNora: We need the print file by four. Can you upload the original before then?\nEmil: I cannot get home until six. But Leena took the same picture and may still have the full-size file.\nNora: I will ask her now. Please do not send another screenshot.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What problem is Nora trying to solve?",
            "options": [
              "A photograph becomes unclear at a larger size",
              "A laptop cannot open the poster file",
              "The printer will not accept color images",
              "A photograph was taken at the wrong location"
            ],
            "answer": 0,
            "evidence": "looks blurred when I enlarge it",
            "reasons": [
              "Büyütünce bulanıklaşma belirtiliyor.",
              "Dosyanın açılamadığı söylenmiyor.",
              "Yazıcı renk sorunu yok.",
              "Konumdan söz edilmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why does Nora decide to contact Leena?",
            "options": [
              "Leena can extend the printing deadline",
              "Emil cannot provide the original in time",
              "Leena has already printed the poster",
              "Emil wants to borrow Leena’s laptop"
            ],
            "answer": 1,
            "evidence": "I cannot get home until six.",
            "reasons": [
              "Son tarihi değiştirme yetkisi yok.",
              "Dörtte gereken dosyaya Emil altıda erişebilir.",
              "Basılmış posterden söz yok.",
              "Dizüstü ödünç istemiyor."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does Nora mean by “Please do not send another screenshot”?",
            "options": [
              "A different screenshot would not address the problem",
              "The poster no longer needs a photograph",
              "Screenshots cannot be sent by message",
              "She has decided to cancel the printing"
            ],
            "answer": 0,
            "evidence": "may still have the full-size file",
            "reasons": [
              "Tam boy dosya gerekiyor, yeni ekran görüntüsü çözmez.",
              "Fotoğraftan vazgeçilmiyor.",
              "Teknik gönderim yasağı yok.",
              "Baskı iptal edilmiyor."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "Clay Envelopes and Visible Accounts",
        "topic": "Clay Envelopes and Visible Accounts",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "historical-transition",
        "text": "One influential account of early writing begins with small clay objects used in some communities to represent quantities of goods. A cone might stand for a measure of grain, while another shape represented a different product. Such tokens helped people keep accounts without depending entirely on memory. Their meaning came from agreed conventions, not from the natural resemblance of clay to grain.\n\nWhen tokens were sealed inside clay envelopes, the containers protected an account from casual alteration. Yet sealing created a practical difficulty: checking the contents required breaking the envelope. Marks impressed on the outside could indicate what was enclosed. Eventually, an external record could do some of the work previously performed by the objects inside. This change did not turn every mark into a word immediately; a numerical record and a system for representing language are different achievements.\n\nThis proposed sequence illustrates how a solution to one administrative problem can create another and encourage a new technique. It also cautions against imagining writing as a single sudden invention. Objects, containers, and surface marks could coexist because each served a useful purpose in a particular transaction.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What gave a token its meaning?",
            "options": [
              "The amount of clay used in each individual object",
              "A shared convention linking a shape with a product",
              "A shape that naturally resembled the product itself",
              "The number of impressions made on the envelope"
            ],
            "answer": 1,
            "evidence": "Their meaning came from agreed conventions",
            "reasons": [
              "Kil miktarının anlamı belirlediği söylenmiyor.",
              "Şekil ile ürün bağı ortak uzlaşmaya dayanır.",
              "Doğal benzerlik açıklaması özellikle reddediliyor.",
              "Dış izler daha sonraki kayıt çözümü."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How did sealing an envelope lead to the use of exterior marks?",
            "options": [
              "Exterior marks made the protected account harder to alter",
              "Exterior marks eliminated the need to agree on token meanings",
              "Exterior marks allowed inspection without opening the container",
              "Exterior marks required a complete spoken-language script"
            ],
            "answer": 2,
            "evidence": "checking the contents required breaking the envelope",
            "reasons": [
              "Bu koruma etkisi mühürlemenin amacı; dış işaretin nedeni değil.",
              "Şekillerin anlamına ilişkin ortak uzlaşma hâlâ gerekli.",
              "Gizli içeriği kırmadan kontrol etmek dış izlerle mümkün olur.",
              "Sayısal kayıt tam dil yazısından ayrılıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What does the author imply about an account made of numerical marks?",
            "options": [
              "It must encode speech before it can replace any physical token",
              "It can record transactions without encoding full language",
              "It provides proof that the enclosed goods actually arrived",
              "It establishes that token systems immediately disappeared"
            ],
            "answer": 1,
            "evidence": "a numerical record and a system for representing language are different achievements",
            "reasons": [
              "Sayısal kayıt ile tam dil yazısı farklıdır.",
              "Tam konuşmayı kodlamadan da işlem kaydı tutabilir.",
              "Malın fiilî teslimi üzerine kanıt tartışılmıyor.",
              "Birlikte kullanım olasılığı özellikle korunuyor."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "In the final paragraph, “coexist” most nearly means",
            "options": [
              "Continue to be used alongside one another",
              "Replace one another in a fixed sequence",
              "Be combined into one physical object",
              "Develop identical systems of meaning"
            ],
            "answer": 0,
            "evidence": "Objects, containers, and surface marks could coexist",
            "reasons": [
              "Coexist aynı dönemde yan yana bulunmak demektir.",
              "Sabit yer değiştirme sırası değil.",
              "Tek nesnede birleşme zorunluluğu yok.",
              "Farklı araçların anlamları eşitlenmiyor."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which account best captures the passage’s explanation of early record keeping?",
            "options": [
              "Writing became useful only after every token was abandoned",
              "Surface marks first became necessary for recording complete speech",
              "Practical problems encouraged successive changes in record keeping",
              "One new technique removed every earlier recording difficulty"
            ],
            "answer": 2,
            "evidence": "a solution to one administrative problem can create another and encourage a new technique",
            "reasons": [
              "Metin eski araçlarla birlikte kullanımı kabul ediyor.",
              "Dış işaretler önce hesap kontrolü sorunuyla açıklanıyor.",
              "Sorun-çözüm zinciri temel açıklama.",
              "Bir çözüm yeni sorun yaratabilir."
            ]
          }
        ]
      },
      {
        "title": "Why One Face of a Moon Stays Familiar",
        "topic": "Why One Face of a Moon Stays Familiar",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "mechanism",
        "text": "A moon can rotate and still keep the same face directed toward its planet. The apparent contradiction disappears when rotation is distinguished from revolution. Rotation is a body turning around its own axis; revolution is its journey around another body. If these two periods are equal, the moon turns once during each trip around the planet, presenting nearly the same side throughout the journey.\n\nThis arrangement, called synchronous rotation, can develop through tidal forces. Gravity pulls more strongly on the near side of a moon than on its far side, deforming the body slightly. If the moon rotates faster than it revolves, the deformation and the planet do not remain perfectly aligned. Their interaction can gradually reduce the difference between the two motions. Energy is dissipated as heat while angular momentum is exchanged within the system.\n\nA familiar demonstration uses a person walking around a chair while always facing it. The person must turn relative to the room to keep facing the chair. Thus a permanently familiar lunar face is not evidence of an absence of rotation. It is evidence of a particular relationship between two kinds of motion.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why does the passage distinguish rotation from revolution?",
            "options": [
              "To show how matched motion periods keep one face toward a planet",
              "To show why a moon must stop rotating before it can be observed",
              "To show that an orbit and a turn always take different times",
              "To show how one lunar side stays permanently out of sunlight"
            ],
            "answer": 0,
            "evidence": "If these two periods are equal",
            "reasons": [
              "İki periyodun eşitliği görünür yüzü açıklar.",
              "Durmak değil dönmek gerekir.",
              "Periyotlar eşit olabilir.",
              "Görünürlük güneş aydınlığıyla aynı şey değil."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What initially makes tidal deformation possible?",
            "options": [
              "Gravity pulls equally on all parts of a rotating moon",
              "Gravity pulls unequally on the near and far sides",
              "The planet pulls only while the moon faces away",
              "The orbital and rotational periods must already be equal"
            ],
            "answer": 1,
            "evidence": "Gravity pulls more strongly on the near side",
            "reasons": [
              "Deformasyon eşitsiz çekimden doğar.",
              "Yakın ve uzak taraf farkı doğrudan neden.",
              "Sürekli hareket, çekimi bu şekilde kesmez.",
              "Eşitlik süreç sonunda oluşabilecek durum."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "The word “dissipated” describes energy that is",
            "options": [
              "Transferred entirely into faster rotation",
              "Converted into heat and spread through the system",
              "Conserved without any change of form",
              "Directed only toward the moon’s visible side"
            ],
            "answer": 1,
            "evidence": "Energy is dissipated as heat",
            "reasons": [
              "Süreç dönmeyi yavaşlatabilir.",
              "Dissipated as heat ısıya dönüşüp dağılmayı anlatır.",
              "Biçim değişimi belirtiliyor.",
              "Tek yüze yönelme anlamı yok."
            ]
          },
          {
            "skill": "inference",
            "prompt": "If the demonstrator never turned relative to the room, what would happen?",
            "options": [
              "The person would continue facing the chair throughout the orbit",
              "The person would turn once relative to the room on each orbit",
              "Different sides of the person would face the chair during the walk",
              "Facing the chair would require the person to stop walking"
            ],
            "answer": 2,
            "evidence": "The person must turn relative to the room to keep facing the chair.",
            "reasons": [
              "Odaya göre dönmeden sürekli aynı yüze bakılamaz.",
              "Soru kişinin odaya göre dönmediğini varsayıyor.",
              "Sabit oda yönelimi sandalyeye bakan tarafı değiştirir.",
              "Dönerek yürümek örnekte mümkün."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "The passage primarily resolves which misconception?",
            "options": [
              "Seeing the same lunar face proves that its rotation has stopped",
              "Keeping one face toward a planet requires a faster orbital period",
              "Tidal deformation ceases whenever a moon completes an orbit",
              "Equal rotation and orbital periods prevent any internal heat loss"
            ],
            "answer": 0,
            "evidence": "not evidence of an absence of rotation",
            "reasons": [
              "Ana yanılgı, aynı yüzün dönmeme sanılmasıdır.",
              "Eşit periyotlar gerekir; daha hızlı dolanma değil.",
              "Böyle her turda sıfırlanma anlatılmıyor.",
              "Geçmiş ısı kaybını eşitlik yasaklamaz."
            ]
          }
        ]
      },
      {
        "title": "A Dance That Gives Directions",
        "topic": "A Dance That Gives Directions",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "signal-and-reference-frame",
        "text": "A returning honeybee can recruit nestmates to a food source by performing movements inside the hive. In one form of this behavior, the dancer repeatedly follows a short straight path while moving its body from side to side, then loops back to begin again. The movements communicate more than general excitement about food. Their orientation and duration provide information that other bees can use outside the hive.\n\nOn a vertical comb, the direction of the straight run is interpreted relative to upward. This angle corresponds to the direction of the food relative to the Sun outside. The dancer therefore translates an outdoor relationship into a different reference frame. A longer straight run generally indicates a more distant destination. Odors carried by the returning bee can additionally help recruits recognize the kind of flower they are seeking.\n\nThe signal is not a miniature map containing every landmark along the route. Recruits still have to fly, orient themselves, and locate the flowers. Wind or changes in food availability can complicate that search. Nevertheless, by combining directional information with distance and odor, the dance allows a small insect colony to coordinate foraging without sending every worker on an entirely independent exploration.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why is the dance described as a translation between reference frames?",
            "options": [
              "It relates an outdoor solar angle to an angle on the comb",
              "It converts the flower’s distance into the direction of the run",
              "It represents the Sun’s position by the flower’s scent",
              "It replaces information about direction with a route landmark"
            ],
            "answer": 0,
            "evidence": "translates an outdoor relationship into a different reference frame",
            "reasons": [
              "Referans çerçeveleri arasındaki eşleme bu.",
              "Mesafe açıyla değil süreyle ilişkilendirilir.",
              "Koku çiçek türüne yardım eder.",
              "Yön bilgisi ortadan kalkmıyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "A longer straight run generally signals",
            "options": [
              "A food source farther around the Sun’s apparent path",
              "A food source farther away from the hive",
              "A food source with a longer flowering season",
              "A food source that should be approached more slowly"
            ],
            "answer": 1,
            "evidence": "A longer straight run generally indicates a more distant destination.",
            "reasons": [
              "Run yönüyle süresi karıştırılıyor.",
              "Daha uzun düz koşu daha uzak kaynağı gösterir.",
              "Çiçeklenme mevsimi süre kodu değil.",
              "Uçuş hızı talimatı anlatılmıyor."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author mention odors?",
            "options": [
              "They allow recruits to calculate distance without watching",
              "They help recruits identify the flowers indicated by the dance",
              "They provide the reference angle used on the vertical comb",
              "They allow a returning bee to report changes in the wind"
            ],
            "answer": 1,
            "evidence": "help recruits recognize the kind of flower they are seeking",
            "reasons": [
              "Mesafe düz bölüm süresine bağlı.",
              "Koku aranan çiçeğin tanınmasına ek ipucu.",
              "Açı referansı petekte yukarı, dışarıda Güneş.",
              "Rüzgâr aramayı etkiler; kodlandığı söylenmiyor."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which information is NOT claimed to be supplied by the dance?",
            "options": [
              "An angle related to the direction of food",
              "A duration related to the distance of food",
              "A complete sequence of landmarks along the route",
              "A signal that can guide other colony members"
            ],
            "answer": 2,
            "evidence": "not a miniature map containing every landmark",
            "reasons": [
              "Yön açısı anlatılıyor.",
              "Mesafe süresi anlatılıyor.",
              "Metin bu tür ayrıntılı haritayı özellikle dışlıyor.",
              "Diğer üyelerin yararlandığı sinyal var."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What is the central point of the passage?",
            "options": [
              "Recruits can use scent alone because the dance contains no direction",
              "A movement signal combines clues that guide collective foraging",
              "Recruits receive a complete route requiring no further orientation",
              "The Sun supplies distance while odors supply the direction"
            ],
            "answer": 1,
            "evidence": "combining directional information with distance and odor",
            "reasons": [
              "Yön ve mesafe bilgisi açıkça var.",
              "Yön, mesafe ve kokunun birleşimi ana fikir.",
              "Arama ve yönelme hâlâ gerekiyor.",
              "Kodların görevleri yanlış eşleştiriliyor."
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 2,
    "topic": "Reused manuscripts, social language, and market information",
    "words": [
      {
        "title": "Postmarks and Journeys",
        "topic": "Postmarks and Journeys",
        "level": "Orta",
        "intro": "An envelope may preserve information that its letter does not mention.",
        "body": "Postal workers stamped dates onto envelopes before sending them through networks of distant offices. These marks now help historians reconstruct routes taken by ordinary correspondence. Sometimes several stamps reveal delays or changes in destination. The address itself can show where the recipient lived at one particular time. Although a letter describes personal events, its outer covering records another story about transportation and administration. Keeping both parts together therefore preserves evidence that would disappear if the envelope were discarded.",
        "notes": [
          "Workers: postal ile meslek grubunu oluşturur.",
          "Dates: damgalanan zaman bilgisi.",
          "Envelopes: onto ile işaretin yüzeyi.",
          "Sending: before sonrasında -ing biçimi.",
          "Through: ağın içinden hareket.",
          "Of: networks ile offices arasındaki bağlantı.",
          "Offices: distant sıfatıyla nitelenen yerler.",
          "Marks: these ile önceki damgalara gönderme.",
          "Help: marks çoğul öznesinin fiili.",
          "Reconstruct: help sonrasında yalın fiil."
        ]
      },
      {
        "title": "Counting Syllables",
        "topic": "Counting Syllables",
        "level": "Orta",
        "intro": "Spoken words can be divided into units that are larger than individual sounds.",
        "body": "These units usually contain vowels surrounded by consonants, although languages organize them in different ways. Speakers often recognize their rhythm without consciously analyzing each sound. Children may clap once for each syllable when learning a song. Yet written letters do not always reveal how many syllables a spoken word contains. Silent letters and changing pronunciation can make spelling an unreliable guide. Listening to the actual word is therefore more useful than simply counting its visible characters.",
        "notes": [
          "Units: these ile önceki birimlere gönderme.",
          "Contain: units öznesinin yalın fiili.",
          "Surrounded: ünlülerin çevresindeki durumu anlatır.",
          "Consonants: by sonrasında çevreleyen sesler.",
          "Languages: organize fiilinin çoğul öznesi.",
          "Them: units sözcüğüne geri döner.",
          "Different: ways sözcüğünün sıfatı.",
          "Speakers: dil kullanıcıları, çoğul isim.",
          "Recognize: often sonrasında ana fiil.",
          "Rhythm: their ile birimlerin ritmi."
        ]
      },
      {
        "title": "Measuring Grain",
        "topic": "Measuring Grain",
        "level": "Orta",
        "intro": "A standard measure allows grain to be traded without counting individual seeds.",
        "body": "Merchants filled containers whose capacities were recognized across their local markets. Buyers could then compare offers without bringing their own measuring equipment. However, similar names did not guarantee identical quantities in neighboring towns. Some authorities displayed official containers so that disputed measures could be checked against them. Such objects made an abstract agreement visible and practical. They remind historians that fair exchange depended not only on prices but also on shared definitions of what was actually being sold.",
        "notes": [
          "Filled: geçmiş zamandaki ticaret eylemi.",
          "Whose: kapların kapasitesini bağlayan ilgi sözcüğü.",
          "Were: capacities çoğul öznesine uyar.",
          "Across: farklı pazarları kapsayan kullanım.",
          "Local: markets sözcüğünü niteler.",
          "Buyers: could fiilinin öznesi.",
          "Then: önceki ortak ölçünün sonucuna geçiş.",
          "Offers: compare fiilinin nesnesi.",
          "Bringing: without sonrasında -ing.",
          "Own: their ile kendilerine ait ekipman."
        ]
      }
    ],
    "daily": [
      {
        "title": "Return Window",
        "topic": "Return Window",
        "format": "Store policy",
        "level": "Orta",
        "text": "Paper Finch Stationery\nUnopened notebooks may be returned within fourteen days with a receipt. Personalized covers cannot be returned unless the printing is faulty. If a faulty cover is reported within fourteen days, we will print a replacement at no charge. Online purchases must be mailed to our warehouse; the campus shop cannot process them.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which purchase qualifies for a free replacement?",
            "options": [
              "A correctly printed personalized cover that the buyer dislikes",
              "A faulty personalized cover reported within fourteen days",
              "An opened notebook with no receipt",
              "An online order brought to the campus shop"
            ],
            "answer": 1,
            "evidence": "faulty cover is reported within fourteen days",
            "reasons": [
              "Beğenmemek kusur sayılmıyor.",
              "Kusur ve süre koşulu birlikte sağlanıyor.",
              "Bu durum ücretsiz değişim kapsamında değil.",
              "Online ürün mağazada işlenmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A customer bought an unopened notebook online. Where should it be sent for a return?",
            "options": [
              "To the warehouse",
              "To the campus shop",
              "To the printing company",
              "To any stationery store"
            ],
            "answer": 0,
            "evidence": "Online purchases must be mailed to our warehouse",
            "reasons": [
              "Online iadelerin adresi depo.",
              "Kampüs mağazası kabul etmiyor.",
              "Baskı firmasına yönlendirme yok.",
              "Başka mağaza seçeneği yok."
            ]
          }
        ]
      },
      {
        "title": "A Connection Worth Keeping",
        "topic": "A Connection Worth Keeping",
        "format": "Travel email",
        "level": "Orta",
        "text": "Subject: Revised rail itinerary\nYour 8:10 departure from Millford has been replaced by the 7:45 service because of track work. This earlier train reaches Crossley at 9:05, allowing you to keep your original 9:20 connection to the airport. Your ticket remains valid and your reserved seat number is unchanged. If you take the later 8:40 service instead, you will need a new airport connection; contact us before traveling so we can arrange it without a booking fee.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which part of the original itinerary can remain unchanged if the passenger takes the 7:45 train?",
            "options": [
              "The departure time from Millford",
              "The train to the airport at 9:20",
              "The arrival time in Crossley at 8:10",
              "The date when track work begins"
            ],
            "answer": 1,
            "evidence": "keep your original 9:20 connection to the airport",
            "reasons": [
              "İlk kalkış değişti.",
              "9.20 aktarması korunuyor.",
              "8.10 eski kalkış saati.",
              "Çalışma tarihi verilmedi."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why is the replacement train earlier rather than later?",
            "options": [
              "It preserves enough time for the scheduled connection",
              "It gives passengers a new reserved seat",
              "It avoids every area affected by track work",
              "It allows passengers to cancel without a fee"
            ],
            "answer": 0,
            "evidence": "reaches Crossley at 9:05, allowing you to keep",
            "reasons": [
              "Erken varış mevcut aktarmayı mümkün kılıyor.",
              "Koltuk numarası değişmiyor.",
              "Güzergâhın tamamen kaçındığı denmiyor.",
              "İptal hakkından söz yok."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What should a passenger do before choosing the 8:40 service?",
            "options": [
              "Purchase a second ticket at the airport",
              "Ask the company to arrange a different connection",
              "Give up the reserved seat without contacting anyone",
              "Wait for a refund to be issued automatically"
            ],
            "answer": 1,
            "evidence": "contact us before traveling so we can arrange it",
            "reasons": [
              "Yeni bilet satın alma talimatı yok.",
              "Şirket farklı aktarmayı ayarlayacak.",
              "Önceden iletişim isteniyor.",
              "Otomatik ücret iadesi belirtilmedi."
            ]
          }
        ]
      },
      {
        "title": "Seeds for the Shared Plot",
        "topic": "Seeds for the Shared Plot",
        "format": "Text exchange",
        "level": "Başlangıç",
        "text": "Tariq: The seeds arrived, but the packet says to start them indoors. Can we sow them in the shared plot tomorrow?\nJo: Not yet. I have trays we can use in the greenhouse. Once the young plants are strong enough, we can move them outside.\nTariq: Good. I will bring compost instead of the outdoor markers.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "What has Tariq changed his mind about doing tomorrow?",
            "options": [
              "Planting the seeds directly in the outdoor plot",
              "Buying seeds for the first time",
              "Moving mature plants into the greenhouse",
              "Repairing the shared greenhouse"
            ],
            "answer": 0,
            "evidence": "Can we sow them in the shared plot tomorrow?",
            "reasons": [
              "Dışarı ekim yerine içte tepsi kullanılacak.",
              "Tohumlar zaten gelmiş.",
              "Genç bitkiler daha sonra dışarı taşınacak.",
              "Onarım konuşulmuyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What will Jo provide?",
            "options": [
              "Outdoor markers",
              "Compost",
              "Planting trays",
              "New seed packets"
            ],
            "answer": 2,
            "evidence": "I have trays we can use",
            "reasons": [
              "İşaretler getirilmeyecek.",
              "Kompostu Tariq getirecek.",
              "Jo tepsileri sağlıyor.",
              "Yeni paket sözü yok."
            ]
          }
        ]
      },
      {
        "title": "A Role Without a Bicycle",
        "topic": "A Role Without a Bicycle",
        "format": "Volunteer listing",
        "level": "Orta",
        "text": "River Festival seeks route guides for Sunday morning. Cycling experience is not required: guides stand at fixed junctions and direct participants. A briefing takes place on Saturday at 4 p.m.; everyone must attend, even previous volunteers, because the route has changed. Reflective jackets are supplied. Bring your own raincoat and a charged phone. Volunteers who can stay until noon should mention this when applying, but shorter shifts are available.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "What does the listing mainly seek?",
            "options": [
              "People to repair participants’ bicycles",
              "People to give directions along a festival route",
              "Experienced cyclists to lead a race",
              "Suppliers of reflective clothing"
            ],
            "answer": 1,
            "evidence": "guides stand at fixed junctions and direct participants",
            "reasons": [
              "Tamir görevi yok.",
              "Sabit noktalarda yön gösterecek gönüllüler aranıyor.",
              "Bisiklet deneyimi gerekmiyor.",
              "Yelekler organizasyonca veriliyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Why must returning volunteers attend the briefing?",
            "options": [
              "The route differs from the previous one",
              "Their cycling skills need testing",
              "Their old jackets are no longer valid",
              "They must apply for a full-day shift"
            ],
            "answer": 0,
            "evidence": "because the route has changed",
            "reasons": [
              "Değişen rota ortak bilgilendirmeyi gerektiriyor.",
              "Bisiklet becerisi aranmadı.",
              "Eski yelek sorunu yok.",
              "Kısa vardiyalar da var."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Which item will the organizers provide?",
            "options": [
              "A charged phone",
              "A raincoat",
              "A reflective jacket",
              "A bicycle"
            ],
            "answer": 2,
            "evidence": "Reflective jackets are supplied.",
            "reasons": [
              "Telefon gönüllüden isteniyor.",
              "Yağmurluk gönüllüden isteniyor.",
              "Yelek sağlanacağı açıkça yazıyor.",
              "Bisiklet gerekli değil ve sağlanmıyor."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "The Writing Beneath the Writing",
        "topic": "The Writing Beneath the Writing",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "reuse-and-recovery",
        "text": "A manuscript page can contain more than one historical text, even when only one is readily visible. When prepared writing material was expensive, a scribe might remove an earlier inscription and use the surface again. The resulting object is called a palimpsest. Reuse was not necessarily an attempt to suppress an author. An unwanted account, an incomplete book, or a text in an unfamiliar language could become a convenient supply of material.\n\nErasure was seldom perfect. Scraping or washing reduced the visibility of earlier letters, but traces could remain within the surface. Modern imaging methods examine how different materials respond to different wavelengths of light. A faint lower inscription may therefore become distinguishable from the more obvious writing above it. Making an image is only one stage, however: interpreting damaged letters still requires linguistic and historical expertise.\n\nThe upper and lower texts also belong to a single physical history. The later handwriting can help establish when the page was reused, while its position and arrangement can explain why only portions of the earlier work survive. Studying only the recovered words would overlook what reuse itself reveals about the changing value and availability of written materials.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why does the author list several kinds of discarded text?",
            "options": [
              "To show that practical reuse need not have been deliberate suppression",
              "To show that every erased text had been judged historically worthless",
              "To show that unfamiliar languages were the only reason for erasure",
              "To show that scribes preserved earlier texts by making them invisible"
            ],
            "answer": 0,
            "evidence": "Reuse was not necessarily an attempt to suppress an author.",
            "reasons": [
              "Birden çok pratik gerekçe sansür zorunluluğunu çürütür.",
              "Dönemin pratik seçimi tarihsel değersizlik kanıtı değil.",
              "Maliyet ve eksiklik gibi başka nedenler de var.",
              "Silmenin amacı görünmez koruma olarak sunulmuyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What can different wavelengths help researchers distinguish?",
            "options": [
              "The identity of every person who reused the page",
              "Faint lower writing from the more obvious upper text",
              "The original page order from the cost of its materials",
              "Scraped letters from the spoken language of the scribe"
            ],
            "answer": 1,
            "evidence": "distinguishable from the more obvious writing above it",
            "reasons": [
              "Görüntüleme her kişinin kimliğini bulmaz.",
              "Işık tepkileri yazı katmanlarını ayırmaya yardım eder.",
              "Malzeme maliyetinden sıra çıkarma yöntemi yok.",
              "Sözlü dil kaydı ölçülmüyor."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which task is NOT described as completed by imaging alone?",
            "options": [
              "Recording responses under different illumination",
              "Increasing the contrast of surviving traces",
              "Interpreting damaged letters within a language",
              "Helping separate lower and upper inscriptions"
            ],
            "answer": 2,
            "evidence": "interpreting damaged letters still requires linguistic and historical expertise",
            "reasons": [
              "Farklı ışık tepkileri görüntülenebilir.",
              "Kontrastı artırmak tekniğin işlevi.",
              "Okuma ve yorum için dil/tarih uzmanlığı da gerekir.",
              "Katman ayrımına görüntüleme yardım eder."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Readily” in the first sentence is closest in meaning to",
            "options": [
              "With little difficulty",
              "In a fixed reading order",
              "For a long period",
              "Under a later inscription"
            ],
            "answer": 0,
            "evidence": "only one is readily visible",
            "reasons": [
              "Readily kolayca anlamına gelir.",
              "Sıra belirtmiyor.",
              "Süre anlamı taşımıyor.",
              "Altta kalma konumu değil."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which approach to a palimpsest does the final paragraph recommend?",
            "options": [
              "Treat the lower text as the sole evidence worth preserving",
              "Study both layers as parts of one object’s history",
              "Date the lower text only from the language of the upper one",
              "Read the upper text only after separating the physical layers"
            ],
            "answer": 1,
            "evidence": "belong to a single physical history",
            "reasons": [
              "Üst katman da tarihleme ve yeniden kullanım kanıtı.",
              "İki yazı ve sayfanın ortak tarihi öneriliyor.",
              "Tek bir dil ölçütü önerilmiyor.",
              "Fiziksel ayırma gerekli değil."
            ]
          }
        ]
      },
      {
        "title": "Changing Languages Without Changing Speakers",
        "topic": "Changing Languages Without Changing Speakers",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "social-explanation",
        "text": "People who know more than one language sometimes alternate between them during a single conversation. This practice, often called code switching, need not indicate that speakers have forgotten a word. They may know equivalent expressions in both languages yet choose one because it fits the immediate social situation. A shift can mark a quotation, signal a change in topic, or acknowledge a listener who has just joined the group.\n\nConsider a family conversation in which everyday plans are discussed in one language but a school notice is quoted in another. The quoted words preserve the voice of the institution that produced them. Returning to the first language can then signal that the speaker is commenting personally rather than continuing the quotation. In this case, the alternation helps organize meaning rather than simply filling a gap in vocabulary.\n\nThe social effects depend on shared knowledge. Listeners who recognize both languages may hear a distinction that others miss. Moreover, not every switch performs the same function: habits, relationships, and the topic all matter. Describing code switching as random mixing therefore misses how carefully speakers can use linguistic choices to manage a conversation and their relationships within it.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "What view of code switching does the passage challenge?",
            "options": [
              "It can signal a change in who is being addressed",
              "It can distinguish a quotation from personal commentary",
              "It is no more than unplanned linguistic confusion",
              "Its effect can depend on the listener’s knowledge"
            ],
            "answer": 2,
            "evidence": "Describing code switching as random mixing therefore misses",
            "reasons": [
              "Bu işlev kabul ediliyor.",
              "Alıntı örneğiyle bu işlev destekleniyor.",
              "Sadece karışıklık açıklamasına karşı çıkılıyor.",
              "Dinleyicinin ortak bilgisi önemlidir."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does the school-notice example demonstrate?",
            "options": [
              "A language change can separate an institutional voice from a personal one",
              "A quotation must be translated before it can fit a family conversation",
              "The language used by a school becomes the family’s only planning language",
              "Preserving a quotation requires keeping the surrounding language unchanged"
            ],
            "answer": 0,
            "evidence": "commenting personally rather than continuing the quotation",
            "reasons": [
              "Alıntı ve kişisel yorum farklı dil seçimiyle ayrılıyor.",
              "Örnek özgün dilde alıntıyı korur.",
              "Planlar başka dilde tartışılıyor.",
              "Örnek çevreleyen dilin değişmesini kullanıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A listener who knows only one of the languages might",
            "options": [
              "Miss a distinction recognized by listeners who know both languages",
              "Recognize all switches solely from changes in the conversation’s topic",
              "Interpret the quotation as proof of a forgotten word",
              "Require the speaker to use only institutional expressions"
            ],
            "answer": 0,
            "evidence": "hear a distinction that others miss",
            "reasons": [
              "İki dil bilgisi olmayan sosyal ayrımı kaçırabilir.",
              "Konu tek açıklama değildir.",
              "Kelime unutma zorunlu yorum değil.",
              "Böyle kullanım zorunluluğu çıkarılmıyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Which factor is explicitly mentioned as influencing a switch?",
            "options": [
              "The historical age of both languages",
              "The relationships among participants",
              "The written form of the quoted notice",
              "The number of equivalent expressions available"
            ],
            "answer": 1,
            "evidence": "habits, relationships, and the topic all matter",
            "reasons": [
              "Dil yaşı etken listesinde yok.",
              "Habits, relationships, topic açıkça sayılıyor.",
              "Bildiri biçimi sosyal etken olarak verilmedi.",
              "Eşanlam sayısı değil kullanım seçimi tartışılıyor."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "The word “equivalent” refers to expressions that are",
            "options": [
              "Comparable in meaning",
              "Associated with equal social status",
              "Used in the same quotation",
              "Produced with similar sounds"
            ],
            "answer": 0,
            "evidence": "equivalent expressions in both languages",
            "reasons": [
              "Equivalent burada anlam bakımından karşılık olmayı anlatır.",
              "Toplumsal statü eşitliği değil.",
              "Aynı alıntıda bulunmak zorunda değil.",
              "Ses benzerliği anlamı yok."
            ]
          }
        ]
      },
      {
        "title": "Prices as Messages About Scarcity",
        "topic": "Prices as Messages About Scarcity",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "causal-chain",
        "text": "A higher price does more than transfer money from buyer to seller. It can also communicate that a product has become harder to obtain relative to the demand for it. When a poor harvest reduces the supply of a particular fruit, buyers may face higher prices even if their preferences have not changed. The resulting price carries information about a shortage that most customers have not observed directly.\n\nThis message can influence behavior on both sides of a market. Some buyers choose a substitute, while sellers may seek additional supplies or plan greater production. These responses can reduce pressure on the scarce product. They are not instantaneous, however. A fruit tree takes years to mature, and transporting a perishable crop from elsewhere may be expensive. A price signal does not remove physical constraints.\n\nNor does a high price always prove that a harvest failed. Changes in demand, transport costs, or the number of competing sellers can produce similar outcomes. Economists therefore distinguish the information a price conveys from a complete explanation of why it changed. Prices coordinate choices, but understanding the event behind a movement requires more evidence than the price alone.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "In the harvest example, what changes while buyers’ preferences may remain the same?",
            "options": [
              "The amount of fruit offered for sale",
              "The demand created by buyers’ changing tastes",
              "The time growers need to mature trees",
              "The cost of moving fruit from other regions"
            ],
            "answer": 0,
            "evidence": "a poor harvest reduces the supply",
            "reasons": [
              "Örnekte hasat azalınca arz düşer.",
              "Tercihler değişmeden fiyat artışı örnekleniyor.",
              "Bu sonraki tepkinin hızını sınırlar.",
              "Taşıma olası ek neden ama hasat örneğinin ilk değişimi değil."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How can substituting another product affect the original shortage?",
            "options": [
              "It increases the immediate supply of the scarce fruit",
              "It reduces pressure from buyers seeking that fruit",
              "It lets growers avoid the time needed to plant trees",
              "It proves that the original shortage was caused by demand"
            ],
            "answer": 1,
            "evidence": "Some buyers choose a substitute",
            "reasons": [
              "İkameye geçiş mevcut arzı çoğaltmaz.",
              "Kıt ürüne yönelik talebin bir kısmını azaltır.",
              "Üretim zamanı fiziksel sınır olarak kalır.",
              "Davranış, ilk kıtlığın nedenini kanıtlamaz."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why are the years needed to grow a fruit tree mentioned?",
            "options": [
              "To show why a production response may be delayed",
              "To explain why customer preferences change each year",
              "To show that higher prices reduce every transport cost",
              "To explain why only local harvests can affect supply"
            ],
            "answer": 0,
            "evidence": "They are not instantaneous, however.",
            "reasons": [
              "Üreticinin hemen daha fazla ürün sunamamasına örnek.",
              "Tercih değişimi neden olarak sunulmuyor.",
              "Taşıma maliyeti yüksek kalabilir.",
              "Dışarıdan ürün taşımak da mümkün."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What would be needed to conclude that a harvest caused a price rise?",
            "options": [
              "Evidence distinguishing a supply loss from other price influences",
              "Confirmation that buyers noticed the new price promptly",
              "A record that growers intend to increase future production",
              "A report that some buyers purchased a substitute fruit"
            ],
            "answer": 0,
            "evidence": "requires more evidence than the price alone",
            "reasons": [
              "Arz, talep ve maliyet etkilerini ayırmak gerekir.",
              "Fiyatın fark edilmesi ilk nedeni açıklamaz.",
              "Gelecek tepki ilk fiyat artışını kanıtlamaz.",
              "İkame sonuç olabilir, nedeni tekleştirmez."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which statement best expresses the passage’s argument?",
            "options": [
              "Prices can coordinate responses without fully explaining their cause",
              "Prices reflect only the supply information growers release publicly",
              "Higher prices guarantee that physical shortages end immediately",
              "Identical prices must be produced by identical market conditions"
            ],
            "answer": 0,
            "evidence": "Prices coordinate choices",
            "reasons": [
              "Bilgi ve koordinasyon var ama tam neden açıklaması değil.",
              "Müşteri doğrudan görmeden de bilgi taşıyabilir.",
              "Fiziksel ve zamansal sınırlamalar devam eder.",
              "Benzer fiyat sonucu farklı nedenlerle çıkabilir."
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 3,
    "topic": "Calendars, warning calls, and words that travel",
    "words": [
      {
        "title": "A Seal on a Package",
        "topic": "A Seal on a Package",
        "level": "Orta",
        "intro": "A seal can indicate whether a closed package has been disturbed.",
        "body": "Someone presses distinctive patterns into soft material placed across the opening of the container. Breaking that material leaves damage which cannot easily be hidden. The pattern can also identify the person responsible for closing the package. However, a seal does not reveal whether the contents were correct before it was applied. It records a particular stage in the handling of an object. Historians therefore distinguish evidence of authorized closure from evidence about what actually traveled inside.",
        "notes": [
          "Presses: someone tekil öznesinin fiili.",
          "Patterns: basılan ayırt edici şekiller.",
          "Soft: material sözcüğünün sıfatı.",
          "Placed: malzemenin yerini açıklayan ortaç.",
          "The: belirli açılma noktasını tanımlar.",
          "Of: opening ile container bağlantısı.",
          "Container: paketin kabı.",
          "That: önceki mühür malzemesini işaret eder.",
          "Leaves: breaking öznesinin tekil yüklemi.",
          "Which: damage sözcüğünü açıklayan bağlayıcı."
        ]
      },
      {
        "title": "Maps of Stars",
        "topic": "Maps of Stars",
        "level": "Orta",
        "intro": "A star map shows relationships among points of light rather than nearby roads.",
        "body": "Mapmakers arrange these points according to their observed positions against the night sky. Brighter stars usually receive larger symbols, making familiar patterns easier to recognize. The map must also indicate when its stars will be visible from a particular location. Because our planet moves around the Sun, the evening view changes through the year. A useful chart therefore combines spatial information with a guide to time. Its empty spaces do not mean that those regions contain nothing.",
        "notes": [
          "Arrange: mapmakers çoğul öznesinin fiili.",
          "Points: these ile haritadaki işaretler.",
          "To: according to birlikte ölçüt bildirir.",
          "Observed: positions sözcüğünü niteler.",
          "Against: yıldız konumlarının arka planı.",
          "Night: sky sözcüğünü niteler.",
          "Brighter: stars sözcüğünü niteleyen karşılaştırma sıfatı.",
          "Usually: receive fiiline sıklık anlamı katan zarf.",
          "Larger: symbols sözcüğünü niteleyen karşılaştırma sıfatı.",
          "Making: daha büyük sembollerin sonucunu bağlayan -ing biçimi."
        ]
      },
      {
        "title": "Blending into Bark",
        "topic": "Blending into Bark",
        "level": "Orta",
        "intro": "An animal can avoid attention by resembling the background behind it.",
        "body": "Its colors may match nearby surfaces while irregular markings interrupt the outline of its body. These two effects can work together, making the animal difficult to distinguish from bark or leaves. However, a pattern useful on one surface may become conspicuous on another. Movement can also reveal an otherwise hidden animal. Camouflage therefore depends on the observer and the viewing conditions, not just on the color of the creature. Remaining still can be as important as having the right markings.",
        "notes": [
          "Colors: its ile hayvanın renkleri.",
          "Match: may sonrasında yalın fiil.",
          "Surfaces: nearby ile çevredeki yüzeyler.",
          "Irregular: markings sözcüğünün sıfatı.",
          "Interrupt: markings çoğul öznesinin fiili.",
          "Outline: the ile beden sınırı.",
          "Its: body öncesinde sahiplik.",
          "These: önceki iki etkiye gönderme.",
          "Effects: two sonrasında çoğul isim.",
          "Work: can sonrasında yalın fiil."
        ]
      }
    ],
    "daily": [
      {
        "title": "Two Ways to Receive a Statement",
        "topic": "Two Ways to Receive a Statement",
        "format": "Account notice",
        "level": "Orta",
        "text": "Your monthly account statement will remain available online at no charge. From next month, a printed copy mailed to your address will cost $2. To stop receiving paper copies, change Delivery Preferences before the final business day of this month. This change affects statements only; replacement cards and security letters will still be sent by post.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which item will carry a new charge?",
            "options": [
              "An online monthly statement",
              "A mailed printed statement",
              "A security letter",
              "A replacement card"
            ],
            "answer": 1,
            "evidence": "a printed copy mailed to your address will cost $2",
            "reasons": [
              "Online erişim ücretsiz kalıyor.",
              "İki dolarlık ücret basılı hesap dökümüne ait.",
              "Güvenlik yazısına ücret belirtilmiyor.",
              "Kart ücretinden söz edilmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "After choosing online statements, what should a customer still expect?",
            "options": [
              "All account mail to stop",
              "A paper statement every month at no charge",
              "Security letters to arrive by post",
              "Delivery Preferences to change automatically each month"
            ],
            "answer": 2,
            "evidence": "security letters will still be sent by post",
            "reasons": [
              "Yalnız hesap dökümleri değişiyor.",
              "Kağıt kopya ücretli.",
              "Güvenlik yazıları postayla devam ediyor.",
              "Aylık otomatik tercih değişimi yok."
            ]
          }
        ]
      },
      {
        "title": "The Room Is Not the Appointment",
        "topic": "The Room Is Not the Appointment",
        "format": "Email",
        "level": "Orta",
        "text": "Subject: Tuesday consultation\nDear Ellis,\nYour consultation with Dr. Sen remains at 2:30 on Tuesday, but it will take place in Room 16 rather than Room 12. Please check in at the usual reception desk first. The message you received yesterday about a 3:00 opening concerned the public lecture, not your appointment. If you plan to attend that lecture afterward, reception can hold your coat, but it cannot store laptops or other valuables.\nRegards,\nMina, Department Office",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What has changed about Ellis’s consultation?",
            "options": [
              "Its day",
              "Its starting time",
              "Its room",
              "Its purpose"
            ],
            "answer": 2,
            "evidence": "Room 16 rather than Room 12",
            "reasons": [
              "Salı günü korunuyor.",
              "2.30 saati değişmiyor.",
              "12 yerine 16 numaralı oda.",
              "Görüşme türü aynı."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does Mina mention yesterday’s message?",
            "options": [
              "To clarify that it referred to a different event",
              "To cancel an earlier invitation to the consultation",
              "To explain why Dr. Sen will arrive late",
              "To ask Ellis to check in at a new reception desk"
            ],
            "answer": 0,
            "evidence": "concerned the public lecture, not your appointment",
            "reasons": [
              "Üçteki açılış konferansa ait, randevuya değil.",
              "Randevu iptal edilmiyor.",
              "Doktorun gecikmesi söylenmiyor.",
              "Resepsiyon her zamanki yerinde."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which restriction does the office specify?",
            "options": [
              "Coats can be stored only until the consultation begins",
              "Laptops cannot be left at reception",
              "Storage is available only to people skipping the lecture",
              "Items for storage must be taken to Room 12"
            ],
            "answer": 1,
            "evidence": "it cannot store laptops or other valuables",
            "reasons": [
              "Palto bırakma konferansa katılım için öneriliyor; böyle erken sınır yok.",
              "Dizüstü ve diğer değerli eşyalar açıkça kapsam dışında.",
              "Tam tersine konferansa giden için öneriliyor.",
              "Depolama yeri resepsiyon; oda 12 eski görüşme odası."
            ]
          }
        ]
      },
      {
        "title": "One Ride, Two Fares",
        "topic": "One Ride, Two Fares",
        "format": "Ticket machine message",
        "level": "Başlangıç",
        "text": "Weekend Return Offer\nBuy an outward ticket on Saturday and return before midnight on Sunday for the same price as a single journey. Both journeys must be between the same two stations. The offer is available only from station machines, not from conductors on trains. Tickets cannot be transferred to another traveler after the outward journey has begun.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Where can a traveler obtain this offer?",
            "options": [
              "From a conductor during the outward journey",
              "From a station ticket machine",
              "At either destination after completing both trips",
              "By transferring another traveler’s used ticket"
            ],
            "answer": 1,
            "evidence": "available only from station machines",
            "reasons": [
              "Trende kondüktör satmıyor.",
              "Tek satış kanalı istasyon makinesi.",
              "Önceden bilet almak gerekir.",
              "Başlamış yolculuk bileti devredilemez."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Which trip would meet the stated conditions?",
            "options": [
              "Travel outward Saturday and return between the same stations Sunday evening",
              "Travel outward Friday and return Sunday evening",
              "Travel outward Saturday and return from a different station Monday",
              "Use a friend’s outward ticket for the return after that friend has traveled"
            ],
            "answer": 0,
            "evidence": "return before midnight on Sunday",
            "reasons": [
              "Günler ve aynı istasyon koşulu sağlanıyor.",
              "Gidiş cumartesi olmalı.",
              "Dönüş hem geç hem farklı istasyondan.",
              "Başlamış yolculuk sonrası devir yasak."
            ]
          }
        ]
      },
      {
        "title": "A Last-Minute Ingredient",
        "topic": "A Last-Minute Ingredient",
        "format": "Cooking-group messages",
        "level": "Orta",
        "text": "Ava: I bought everything for tomorrow’s soup except the beans. The shop had only dried ones.\nBen: Dried beans are fine, but they need soaking tonight and a longer cooking time tomorrow.\nAva: I will not be home until late. Could we use the canned beans in the club cupboard instead?\nBen: Yes, if the cans are unopened and within their date. Drain them first, then add them near the end; they are already cooked.\nAva: I will check the labels when I arrive.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why does Ava suggest the cupboard supplies?",
            "options": [
              "They may avoid the preparation time required for dried beans",
              "They must be soaked longer than the shop’s beans",
              "They are guaranteed to have a later date",
              "They would allow the soup to be served without cooking any ingredients"
            ],
            "answer": 0,
            "evidence": "they need soaking tonight and a longer cooking time tomorrow",
            "reasons": [
              "Geç dönüş nedeniyle ön hazırlığı azaltır.",
              "Konserve önceden pişmiş, ıslatma gerekmiyor.",
              "Tarih kontrol edilmeden bilinmez.",
              "Diğer malzemelerin pişmesi hakkında çıkarım yok."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What must Ava verify before using the cans?",
            "options": [
              "That they contain dried beans",
              "That they are unopened and not past their date",
              "That they have been soaking overnight",
              "That the shop sells the same brand"
            ],
            "answer": 1,
            "evidence": "unopened and within their date",
            "reasons": [
              "Konserve fasulye öneriliyor.",
              "Kapalı ve tarih içinde olma koşulu açık.",
              "Konserve için ıslatma talimatı yok.",
              "Marka eşleşmesi istenmiyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "Why should the canned beans be added near the end?",
            "options": [
              "They have already been cooked",
              "They need more water than dried beans",
              "Their labels must remain visible",
              "The soup must cool before they can be drained"
            ],
            "answer": 0,
            "evidence": "they are already cooked",
            "reasons": [
              "Uzun pişirme gerektirmedikleri için sona eklenir.",
              "Su karşılaştırması yok.",
              "Etiket görünürlüğüyle ilişkisi yok.",
              "Önce süzme isteniyor, soğuma değil."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "Keeping a Calendar with the Seasons",
        "topic": "Keeping a Calendar with the Seasons",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "accumulated-error-and-correction",
        "text": "A calendar can count days accurately and still drift away from the seasons. The difficulty arises because the time Earth takes to complete its seasonal cycle is not an exact whole number of days. A system that assigns the same whole number to every year leaves a small difference unaccounted for. Repeated year after year, that difference becomes large enough for a date associated with spring to occur noticeably earlier or later in the seasonal cycle.\n\nAdding an occasional extra day reduces this drift. But even a simple rule of adding one day every four years is only an approximation. More elaborate calendars sometimes omit an extra day that the simple rule would have supplied. Such omissions are corrections to the correction, allowing the average length of the calendar year to follow the seasonal year more closely.\n\nThe aim is not to change how quickly Earth moves. It is to adjust a human counting system to a natural interval that does not divide neatly into its units. This distinction explains why calendar reform can alter the sequence of written dates without changing the actual sequence of sunrises, sunsets, or seasons that people experience.",
        "questions": [
          {
            "skill": "relation",
            "prompt": "Why can a small yearly difference eventually matter?",
            "options": [
              "It builds up over repeated annual cycles",
              "It shortens each successive natural day",
              "It resets whenever a new calendar month begins",
              "It affects leap years but not ordinary years"
            ],
            "answer": 0,
            "evidence": "Repeated year after year, that difference becomes large enough",
            "reasons": [
              "Küçük fark her yıl birikir.",
              "Doğal günün süresini kısaltmaz.",
              "Ay değişince toplam hata sıfırlanmaz.",
              "Hata yalnız artık yıllara özgü değil."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "What does the phrase “corrections to the correction” describe?",
            "options": [
              "Occasionally leaving out a day a simpler rule would add",
              "Adding the same leap day in two consecutive years",
              "Dropping the annual count whenever the seasons shift",
              "Replacing extra days with equal-length calendar months"
            ],
            "answer": 0,
            "evidence": "omit an extra day that the simple rule would have supplied",
            "reasons": [
              "Basit ekleme kuralının fazlası arada atlanır.",
              "Ardışık iki yıl ekleme örneği yok.",
              "Yıl sayımı terk edilmiyor.",
              "Ayları eşitleme yöntemi anlatılmıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What remains unchanged when a calendar reform adjusts written dates?",
            "options": [
              "The printed labels assigned to all future dates",
              "The order of naturally occurring seasonal events",
              "The rule deciding which years receive extra days",
              "The number of calendar dates included in every year"
            ],
            "answer": 1,
            "evidence": "without changing the actual sequence of sunrises, sunsets, or seasons",
            "reasons": [
              "Etiketler reformla değişebilir.",
              "Doğal olayların akışı sayma kuralından bağımsız.",
              "Ek gün kuralı tam değişen şey olabilir.",
              "Artık ve normal yıllar farklı gün sayabilir."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Drift” in the first paragraph refers to",
            "options": [
              "A gradual loss of alignment",
              "A deliberate omission of a date",
              "A complete cycle of the seasons",
              "An exact match between intervals"
            ],
            "answer": 0,
            "evidence": "drift away from the seasons",
            "reasons": [
              "Takvim ile mevsimlerin giderek ayrılması.",
              "Bir tarih atlamak çözüm türü olabilir, drift değil.",
              "Çevrimin kendisi değil uyumsuzluk.",
              "Tam eşleşmenin tersi."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What underlying problem do calendar corrections address?",
            "options": [
              "A seasonal interval does not equal a whole number of days",
              "A seasonal interval changes whenever calendar rules change",
              "A whole-day count always produces identical seasonal dates",
              "A four-year correction removes every remaining difference"
            ],
            "answer": 0,
            "evidence": "does not divide neatly into its units",
            "reasons": [
              "Doğal dönem ile tam gün birimi uyuşmaz.",
              "Sayma yöntemi doğal dönemi değiştirmez.",
              "Metin bunun tersine birikmeyi açıklar.",
              "Basit dört yıllık kural da yaklaşık kalır."
            ]
          }
        ]
      },
      {
        "title": "Warnings That Lead to Different Escapes",
        "topic": "Warnings That Lead to Different Escapes",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "signal-classification",
        "text": "An alarm call is useful only if listeners respond in a way that helps them avoid danger. For some monkeys, different predators create different escape problems. Moving into a tree may help an animal avoid a predator approaching along the ground, but the same movement can expose it to a threat from above. A single undifferentiated instruction to escape would therefore leave out important information.\n\nVervet monkeys are known for producing different alarm calls in different predator situations. Listeners can respond to a call by looking or moving in a way appropriate to that type of threat, even when the predator is not immediately visible. This does not require the calls to be words in exactly the human sense. Their significance can be investigated through the relationship among the circumstances, the sound produced, and the behavior that follows.\n\nYoung animals do not always use the calls as selectively as adults. Experience can refine which situations evoke a particular alarm and how listeners interpret it. The system thus combines a species-typical ability with learning. Understanding it requires more than counting the number of distinct sounds: researchers must examine how those sounds help animals make decisions in their everyday environment.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why does the author contrast dangers from the ground and from above?",
            "options": [
              "To show that a suitable escape depends on the kind of threat",
              "To show that moving upward is safest in either situation",
              "To show that all predators can be avoided by the same action",
              "To show that the location of a caller determines predator type"
            ],
            "answer": 0,
            "evidence": "the same movement can expose it to a threat from above",
            "reasons": [
              "Aynı hareket tehdit türüne göre farklı sonuç verir.",
              "Yukarı çıkmak hava tehdidine maruz bırakabilir.",
              "Farklı kaçış gereği örnekleniyor.",
              "Çağıranın konumu değil yırtıcının geliş yolu tartışılıyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What can a listener do when the predator is not visible?",
            "options": [
              "Make a response appropriate to the alarm category",
              "Confirm the predator’s exact location from the sound alone",
              "Decide whether the caller has seen the same predator before",
              "Choose a response only after visually checking the threat"
            ],
            "answer": 0,
            "evidence": "even when the predator is not immediately visible",
            "reasons": [
              "Yırtıcı görünmese de alarm türüne uygun tepki olabilir.",
              "Tam konum kodlandığı söylenmiyor.",
              "Çağıranın geçmiş deneyimi çözümlenmiyor.",
              "Görme zorunluluğu açıkça kaldırılıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What does the discussion of young animals suggest?",
            "options": [
              "Experience can improve how selectively existing calls are used",
              "Experience replaces all early calls with entirely new sounds",
              "Adults respond correctly because they ignore the call category",
              "Young animals already restrict each call as narrowly as adults"
            ],
            "answer": 0,
            "evidence": "Experience can refine which situations evoke a particular alarm",
            "reasons": [
              "Deneyim durum ve çağrı eşleşmesini seçici yapabilir.",
              "Yeni ses icadı gerektiği söylenmiyor.",
              "Kategori tepki için önemli.",
              "Yavruların daha az seçici olabildiği belirtiliyor."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which claim does the passage specifically avoid making?",
            "options": [
              "Calls may be associated with different threats",
              "Listeners may respond without seeing a predator",
              "The calls have exactly the status of human words",
              "Experience may refine the use of particular calls"
            ],
            "answer": 2,
            "evidence": "does not require the calls to be words in exactly the human sense",
            "reasons": [
              "Durum farkları açıklanıyor.",
              "Görmeden tepki açıkça var.",
              "İnsan kelimeleriyle tam eşitleme yapılmıyor.",
              "Deneyimle gelişme kabul ediliyor."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What must researchers consider to understand the alarm system?",
            "options": [
              "How sounds connect circumstances with resulting actions",
              "How many acoustic categories exist, regardless of their use",
              "How accurately every caller can identify each predator’s location",
              "How closely alarm sounds resemble the speech of human observers"
            ],
            "answer": 0,
            "evidence": "circumstances, the sound produced, and the behavior that follows",
            "reasons": [
              "Araştırmanın temel ilişkisi bağlam-ses-davranış.",
              "Yalnız sesleri saymanın yetmediği belirtiliyor.",
              "Kesin konum bulma ölçütü önerilmiyor.",
              "İnsan sesine benzerlik şart değil."
            ]
          }
        ]
      },
      {
        "title": "When a Borrowed Word Becomes Ordinary",
        "topic": "When a Borrowed Word Becomes Ordinary",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "linguistic-adaptation",
        "text": "A word can enter a language through contact with speakers of another language. Sometimes the borrowing accompanies an unfamiliar object or practice; at other times, speakers adopt a new expression even though an older one already exists. The borrowed form may carry associations with a profession, a social group, or a style of life that the existing word does not convey.\n\nBorrowing is not simply the storage of an unchanged foreign item. Speakers may alter its sounds to fit familiar patterns and add the endings used by other words in their language. A noun can acquire an ordinary plural form, for example. Its meaning can also narrow or broaden. A word that once named several related objects may come to identify only one of them in its new setting.\n\nAfter many generations, speakers may use a borrowed word without recognizing its origin. This does not make its history disappear; it changes the kind of evidence needed to recover that history. Written records and comparisons across languages can reveal a journey that everyday intuition no longer detects. The boundary between native and borrowed vocabulary is therefore partly historical rather than a distinction speakers can always hear.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why might speakers borrow a word even when they already have a similar one?",
            "options": [
              "It may carry a social association the existing word lacks",
              "It must name an object that nobody in the group has seen",
              "It prevents the older expression from changing its meaning",
              "It guarantees the same interpretation in both languages"
            ],
            "answer": 0,
            "evidence": "associations with a profession, a social group, or a style of life",
            "reasons": [
              "Meslek, grup veya yaşam biçimi çağrışımı tercih nedeni.",
              "Nesne biliniyor da olabilir.",
              "Eski sözcüğün değişimini engellediği denmiyor.",
              "Yeni dilde anlam kayması mümkün."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Which example illustrates grammatical adaptation?",
            "options": [
              "Giving a borrowed noun a regular local plural ending",
              "Restricting a borrowed word to one of its earlier meanings",
              "Using a borrowed word without knowing its foreign origin",
              "Choosing a borrowed expression for its social associations"
            ],
            "answer": 0,
            "evidence": "A noun can acquire an ordinary plural form",
            "reasons": [
              "Dilbilgisel uyarlama yerel çoğul ekiyle örnekleniyor.",
              "Bu anlamsal daralma örneği, dilbilgisel ek değil.",
              "Köken farkındalığı başka aşama.",
              "Toplumsal tercih dilbilgisel biçim değişimi değil."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "In this passage, a meaning that “narrows”",
            "options": [
              "Covers fewer kinds of referent",
              "Uses fewer syllables in speech",
              "Receives fewer grammatical endings",
              "Appears in fewer written documents"
            ],
            "answer": 0,
            "evidence": "identify only one of them in its new setting",
            "reasons": [
              "Narrow anlamın kapsamını küçültür.",
              "Ses uzunluğuyla ilgili değil.",
              "Ek sayısını belirtmiyor.",
              "Belge sıklığı anlamı yok."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why are written records and comparisons mentioned?",
            "options": [
              "They can recover an origin that current intuition no longer reveals",
              "They guarantee that a word keeps its first meaning unchanged",
              "They identify foreign words solely from their current pronunciation",
              "They show that grammatical adaptation occurs before every borrowing"
            ],
            "answer": 0,
            "evidence": "reveal a journey that everyday intuition no longer detects",
            "reasons": [
              "Köken bugünkü sezgiden saklansa da kanıtla bulunabilir.",
              "Anlam değişimini durdurmazlar.",
              "Yalnız güncel sesletim yeterli olmayabilir.",
              "Zorunlu evrensel sıra iddia edilmiyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How does the final paragraph extend the second paragraph?",
            "options": [
              "It links adaptation with the later difficulty of recognizing origin",
              "It replaces the account of adaptation with an account of disappearance",
              "It argues that semantic change prevents all historical comparison",
              "It limits borrowing to words preserved without any local endings"
            ],
            "answer": 0,
            "evidence": "use a borrowed word without recognizing its origin",
            "reasons": [
              "Uyarlamadan zamanla kökenin tanınmazlığına geçiş.",
              "Sözcüğün yok olması anlatılmıyor.",
              "Tarihsel karşılaştırma yararlı kalır.",
              "Yerel eklerle uyarlama kabul ediliyor."
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 4,
    "topic": "Merchant promises, comet tails, and repaired objects",
    "words": [
      {
        "title": "Promises in an Account Book",
        "topic": "Promises in an Account Book",
        "level": "Orta",
        "intro": "An account book can preserve transactions that involved no immediate exchange of coins.",
        "body": "Shopkeepers recorded purchases beside customer names when payment would follow at some later date. These entries linked goods already supplied with money still owed. Crossing out an entry could indicate that the obligation had been settled. However, historians must first understand the particular symbols used by the writer. A mark that looks like cancellation may instead refer to another page. Reading such records therefore requires attention to the habits of the bookkeeper as well as the amounts recorded.",
        "notes": [
          "Recorded: geçmiş zamandaki kayıt eylemi.",
          "Beside: adların yanındaki konumu anlatır.",
          "Names: customer ile müşteri adları.",
          "Payment: would follow yapısının öznesi.",
          "Follow: would sonrasında yalın fiil.",
          "Some: belirsiz ileri zamanı belirtir.",
          "Date: later ile daha sonraki tarih.",
          "Entries: these ile hesap kayıtları.",
          "Goods: linked fiilinin nesnesi.",
          "Supplied: already ile daha önce teslim edilmiş."
        ]
      },
      {
        "title": "Spaces Between Words",
        "topic": "Spaces Between Words",
        "level": "Orta",
        "intro": "A familiar page layout can hide the decisions that make reading easier.",
        "body": "Modern readers usually expect spaces between neighboring words, although earlier writing traditions often joined words together. Separating them can reduce uncertainty about where one expression ends and another begins. Punctuation supplies further clues about relationships among parts of a sentence. These conventions vary across languages and historical periods. They are not simply decorations added after meaning has been created. The visible organization of a page can actively guide how a reader divides and interprets its language.",
        "notes": [
          "Readers: modern ile günümüz okurları.",
          "Expect: usually sonrasında ana fiil.",
          "Between: iki komşu öğe arasını bağlar.",
          "Words: neighboring ile yan yana sözcükler.",
          "Earlier: writing traditions ifadesini niteler.",
          "Traditions: yazı gelenekleri, çoğul isim.",
          "Joined: often sonrasında geçmiş eylem.",
          "Together: birleştirme biçimini anlatır.",
          "Them: sözcükleri ayırma nesnesi.",
          "Reduce: can sonrasında yalın fiil."
        ]
      },
      {
        "title": "Following Ant Trails",
        "topic": "Following Ant Trails",
        "level": "Orta",
        "intro": "An ant can leave a chemical trail that helps other ants find food.",
        "body": "Other workers detect these chemicals through sensitive organs located on their antennae. When many successful foragers follow the same route, they reinforce its chemical signal. A path leading to an empty food source may gradually fade as fewer ants renew it. The colony can therefore change its collective movements without receiving instructions from one central leader. Yet old trails do not vanish immediately, so the group may continue using an outdated route for a short period.",
        "notes": [
          "Workers: other ile başka işçi karıncalar.",
          "These: chemicals sözcüğünü önceki izlere bağlar.",
          "Through: algılamanın aracını belirtir.",
          "Organs: sensitive sıfatının çoğul ismi.",
          "On: organların anten üzerindeki konumu.",
          "Antennae: their ile antenler.",
          "Many: başarılı toplayıcıların sayısını belirtir.",
          "Foragers: follow fiilinin çoğul öznesi.",
          "The: belirli ortak rotayı tanımlar.",
          "Route: the same ile karıncaların izlediği belirli ortak güzergâh."
        ]
      }
    ],
    "daily": [
      {
        "title": "A Deposit Is Not the Full Price",
        "topic": "A Deposit Is Not the Full Price",
        "format": "Booking confirmation",
        "level": "Orta",
        "text": "Clay House Studio\nYour place in the six-week pottery course is reserved. We have received your $30 deposit. The remaining $90 is due at the first class. This includes clay and firing, but not tools. You may bring your own tools or borrow a studio kit for a refundable $15 deposit, returned when the complete kit is handed back.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What is included in the course price?",
            "options": [
              "A tool kit that students keep",
              "Clay and firing",
              "Every deposit paid to the studio",
              "A second six-week course"
            ],
            "answer": 1,
            "evidence": "This includes clay and firing, but not tools.",
            "reasons": [
              "Araçların mülkiyeti verilmiyor.",
              "Kil ve fırınlama ücret içinde.",
              "Araç depozitosu ayrı ve iade edilebilir.",
              "İkinci kurs dahil değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What must a student who borrows a kit do to recover the extra $15?",
            "options": [
              "Finish every pot before the first class",
              "Return the entire kit",
              "Pay the $90 balance twice",
              "Replace the studio’s supply of clay"
            ],
            "answer": 1,
            "evidence": "returned when the complete kit is handed back",
            "reasons": [
              "İlk dersten önce ürün bitirme şartı yok.",
              "Kitin eksiksiz iadesi depozitoyu geri getirir.",
              "Tekrar ödeme istenmiyor.",
              "Kil yenileme koşulu yok."
            ]
          }
        ]
      },
      {
        "title": "An Interview Without a Camera",
        "topic": "An Interview Without a Camera",
        "format": "Recruitment email",
        "level": "Orta",
        "text": "Subject: Initial conversation\nThank you for applying to the campus archive. The first interview is a twenty-minute phone call, not a video meeting. Please choose a slot using the link below by Wednesday evening. You do not need to prepare a presentation; we will discuss your availability and your experience handling detailed records. Shortlisted applicants will later be invited to an in-person practical task. That task is separate from this first conversation, and its date has not yet been fixed.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "What action does the email ask the applicant to take now?",
            "options": [
              "Select a time for a telephone interview",
              "Submit a video presentation",
              "Visit the archive for a practical task",
              "Confirm a fixed date for the final selection"
            ],
            "answer": 0,
            "evidence": "choose a slot using the link below by Wednesday evening",
            "reasons": [
              "İstenen güncel adım telefon saati seçmek.",
              "Video ve sunum gerekmediği söyleniyor.",
              "Uygulamalı görev sonraki aşama.",
              "O aşamanın tarihi henüz belirlenmedi."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What will be discussed during the first conversation?",
            "options": [
              "The design of a presentation",
              "The applicant’s availability and relevant experience",
              "The results of a completed practical task",
              "The archive’s camera equipment"
            ],
            "answer": 1,
            "evidence": "your availability and your experience handling detailed records",
            "reasons": [
              "Sunum hazırlığı istenmiyor.",
              "Uygunluk ve ayrıntılı kayıt deneyimi belirtiliyor.",
              "Görev henüz yapılmadı.",
              "Kamera ekipmanı konu değil."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What can an invitation to the practical task indicate?",
            "options": [
              "The applicant has passed an initial selection stage",
              "The applicant has already been offered the job",
              "The phone call has been replaced by a video meeting",
              "All applicants must attend on Wednesday evening"
            ],
            "answer": 0,
            "evidence": "Shortlisted applicants will later be invited",
            "reasons": [
              "Davet kısa listeye kalmayı gösterir.",
              "İş teklifi anlamına gelmiyor.",
              "Telefon aşaması ayrı kalıyor.",
              "Çarşamba seçim için son tarih."
            ]
          }
        ]
      },
      {
        "title": "Borrow a Bag, Bring It Back",
        "topic": "Borrow a Bag, Bring It Back",
        "format": "Market sign",
        "level": "Başlangıç",
        "text": "Forgot your shopping bag? Borrow one from the wooden rack beside the information desk. There is no charge, but please return it on your next visit so another shopper can use it. Bags on the metal display inside the craft tent belong to individual sellers and are for sale. Please do not take those as loan bags.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Where are the bags that customers may borrow?",
            "options": [
              "On the metal display in the craft tent",
              "On the wooden rack beside the information desk",
              "At every individual craft stall",
              "Behind the sellers’ payment counters"
            ],
            "answer": 1,
            "evidence": "wooden rack beside the information desk",
            "reasons": [
              "Metal teşhirdeki çantalar satılık.",
              "Ödünç çantaların yeri ahşap askılık.",
              "Her tezgâhta bulunduğu söylenmiyor.",
              "Kasaların arkası belirtilmedi."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the sign distinguish the two displays?",
            "options": [
              "To prevent shoppers from treating sellers’ merchandise as free loans",
              "To require all shoppers to buy a bag before entering",
              "To explain that borrowed bags can never be returned",
              "To direct sellers to move their products onto the wooden rack"
            ],
            "answer": 0,
            "evidence": "Please do not take those as loan bags.",
            "reasons": [
              "Satılık ile ödünç çantaların karışmasını önler.",
              "Satın alma zorunluluğu yok.",
              "Sonraki ziyarette iade isteniyor.",
              "Ürünleri taşıma talimatı yok."
            ]
          }
        ]
      },
      {
        "title": "A Tour That Starts Before the Opening",
        "topic": "A Tour That Starts Before the Opening",
        "format": "Museum website update",
        "level": "Orta",
        "text": "The public galleries open at 10 a.m., but our behind-the-scenes tour begins at 9:30. Tour ticket holders should ring the staff entrance bell on Cedar Lane at 9:20. Do not wait at the main doors, which remain locked until 10. The tour includes a staircase and cannot accommodate large bags; free lockers are available just inside the staff entrance. Gallery admission is included in the tour ticket, so participants may stay after the tour ends.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What should a tour ticket holder do at 9:20?",
            "options": [
              "Join the general gallery queue at the main doors",
              "Ring the bell at the Cedar Lane staff entrance",
              "Wait inside the public galleries",
              "Buy a separate gallery admission ticket"
            ],
            "answer": 1,
            "evidence": "ring the staff entrance bell on Cedar Lane at 9:20",
            "reasons": [
              "Ana kapılar henüz kapalı.",
              "Özel tur için zil çalınacak.",
              "Galeriler onda açılıyor.",
              "Galeri girişi tur ücretinde."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What advantage does the tour ticket provide after the tour?",
            "options": [
              "Access to the galleries without another admission purchase",
              "Permission to use every staff-only staircase freely",
              "A free large bag to carry purchases",
              "Entry to the galleries before their opening time"
            ],
            "answer": 0,
            "evidence": "Gallery admission is included in the tour ticket",
            "reasons": [
              "Turdan sonra ek giriş bileti gerekmez.",
              "Sınırsız personel alanı izni yok.",
              "Çanta verilmiyor, dolap sağlanıyor.",
              "Tur sonrası hak soruluyor; galeri erken açılmıyor."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which statement is inconsistent with the update?",
            "options": [
              "The tour starts before the galleries open",
              "There are lockers near the tour entrance",
              "Large bags can be carried throughout the tour",
              "Tour participants may remain for a gallery visit"
            ],
            "answer": 2,
            "evidence": "cannot accommodate large bags",
            "reasons": [
              "Tur 9.30, galeriler 10.00.",
              "Dolaplar personel girişinin içinde.",
              "Büyük çantayla gezilemez.",
              "Tur sonrası kalma hakkı var."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "A Promise That Could Travel",
        "topic": "A Promise That Could Travel",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "institutional-problem-solution",
        "text": "Moving coins over a long distance can be expensive and risky. Merchants trading between cities therefore developed ways to settle obligations without transporting every payment as metal. In one arrangement, a merchant paid an agent in the departure city and received a document authorizing payment by a partner in the destination city. The paper was valuable because a network of people agreed to honor the promise it represented.\n\nSuch arrangements depended on more than skillful handwriting. Agents needed reliable information about one another, records of outstanding obligations, and ways to settle the balances between their businesses. A merchant who presented a document at the destination was relying on relationships that might be largely invisible during the transaction. A broken promise could damage confidence in more than one participant.\n\nDocuments of payment did not make trust unnecessary; they reorganized it. Instead of judging the weight and quality of a bag of coins at each transfer, traders had to assess who stood behind a claim and whether it would be accepted elsewhere. This helps explain why financial innovations often developed alongside durable commercial relationships. The usefulness of the paper arose from the arrangements supporting it, not merely from the material on which words were written.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What did the document authorize in the arrangement described?",
            "options": [
              "A partner’s payment in the destination city",
              "A refund of transport costs at the departure city",
              "An immediate balancing of every agent’s accounts",
              "A guarantee that the merchant’s goods had arrived"
            ],
            "answer": 0,
            "evidence": "authorizing payment by a partner in the destination city",
            "reasons": [
              "Belgenin yetkisi varış kentinde ödeme.",
              "Taşıma maliyeti iadesi değil.",
              "Bakiyeler ayrıca kapatılmalı.",
              "Mal teslimi kanıtı olarak tanımlanmıyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why could one broken promise affect more than the person who issued it?",
            "options": [
              "Reliability was shared across interconnected business relationships",
              "Every partner had promised to pay each obligation personally",
              "The same merchant was physically present at both ends of a payment",
              "Replacing coins made all accounts equally easy to inspect"
            ],
            "answer": 0,
            "evidence": "damage confidence in more than one participant",
            "reasons": [
              "Bir kişide kırılan güven ilişkili ağa yayılabilir.",
              "Her borcu herkes üstleniyor denmiyor.",
              "Belgenin avantajı mesafeyi aşmak.",
              "Kayıt denetiminin eşit kolaylığı iddia edilmiyor."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Outstanding obligations” are obligations that are",
            "options": [
              "Not yet settled",
              "Especially profitable",
              "Already transferred elsewhere",
              "Too old to be recorded"
            ],
            "answer": 0,
            "evidence": "records of outstanding obligations",
            "reasons": [
              "Outstanding ödenmemiş, kapanmamış anlamında.",
              "Karlılık niteliği değil.",
              "Başka yere devredilmiş olmak zorunda değil.",
              "Kayıt dışı eski anlamı yok."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author contrast weighing coins with assessing a claim’s backers?",
            "options": [
              "To explain a shift from checking metal to evaluating a payment network",
              "To explain why merchants continued weighing every coin after using paper",
              "To show that documents removed the need to assess other traders",
              "To show that paper was valuable mainly because it was easy to write on"
            ],
            "answer": 0,
            "evidence": "they reorganized it",
            "reasons": [
              "Güven nesneden ilişki ağına yeniden düzenleniyor.",
              "Karşıtlık her transferde tartma ihtiyacını azaltmayı anlatır.",
              "Tüccar değerlendirmesi devam eder.",
              "Kağıt malzemesinin kendisi yeterli değil."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "What made the paper useful as a payment instrument?",
            "options": [
              "The relationships and settlement arrangements behind it",
              "The amount of metal used to authenticate every page",
              "The elimination of all balances between the agents",
              "The merchant’s ability to inspect the destination in person"
            ],
            "answer": 0,
            "evidence": "arrangements supporting it",
            "reasons": [
              "Belgenin işlevi destekleyen ödeme ve güven ağı.",
              "Her sayfada metal doğrulama anlatılmıyor.",
              "Bakiyelerin kaydı ve kapatılması gerekir.",
              "Görünmeyen ilişkilere dayanma vurgulanıyor."
            ]
          }
        ]
      },
      {
        "title": "Why a Comet Can Have Two Tails",
        "topic": "Why a Comet Can Have Two Tails",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "contrasting-mechanisms",
        "text": "A comet is often pictured with a tail streaming behind it, as though it were an aircraft moving through air. That picture can be misleading. As a comet approaches the Sun, warming allows material to escape from its icy nucleus, producing a surrounding cloud. Dust and gas from this cloud can form tails, but their directions are strongly influenced by the Sun rather than simply by the direction of travel.\n\nDust particles are pushed by sunlight and continue to move under gravity, so the dust tail can form a broad curve. Gas that becomes electrically charged interacts with the solar wind, a flow of particles from the Sun. This ion tail tends to point more directly away from the Sun. Because the two materials respond differently, their tails need not lie along the same line.\n\nThe distinction matters when interpreting a comet’s appearance. A tail pointing away from the Sun does not tell an observer that the comet is traveling toward it at that moment. After passing the Sun, the comet can move outward with material extending generally ahead of its motion. The tails reveal interactions between solar influences and escaping material, not a simple trail marking the path already traveled.",
        "questions": [
          {
            "skill": "main-idea",
            "prompt": "Which familiar picture does the passage correct?",
            "options": [
              "A tail always follows the comet’s direction of travel",
              "A tail may contain material escaping from a nucleus",
              "Solar influences can act differently on dust and gas",
              "A comet can release more material when warmed"
            ],
            "answer": 0,
            "evidence": "not a simple trail marking the path already traveled",
            "reasons": [
              "Metnin düzelttiği uçak izi benzetmesi.",
              "Bu kabul edilen mekanizma.",
              "Bu iki kuyruğun ayrımını açıklıyor.",
              "Bu bulut oluşumunu açıklar."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What produces the cloud around an approaching comet?",
            "options": [
              "Material released as the icy nucleus warms",
              "Material accumulated only after an outward journey begins",
              "Solar particles that cool and become the nucleus",
              "Dust that remains gravitationally fixed behind the comet"
            ],
            "answer": 0,
            "evidence": "warming allows material to escape from its icy nucleus",
            "reasons": [
              "Yaklaşırken ısınma çekirdek maddesini serbest bırakır.",
              "Güneşe yaklaşırken de bulut oluşur.",
              "Güneş parçacıkları çekirdeği oluşturuyor denmiyor.",
              "Maddenin sabit arka iz olması reddediliyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "Why may the dust and ion tails point in different directions?",
            "options": [
              "Dust and charged gas respond to different solar effects",
              "The two tails record separate earlier paths of the comet",
              "The gas tail follows gravity while dust follows only solar wind",
              "The two tails always form at exactly opposite orbital positions"
            ],
            "answer": 0,
            "evidence": "the two materials respond differently",
            "reasons": [
              "Toz ve yüklü gazın tepkileri farklı yönleri açıklıyor.",
              "Geçmiş güzergâh kaydı değiller.",
              "Etkiler yanlış bileşenlere atanıyor.",
              "Tam zıt yörünge konumu kuralı yok."
            ]
          },
          {
            "skill": "inference",
            "prompt": "A comet moving outward from the Sun could have a tail that",
            "options": [
              "Extends generally in front of its motion",
              "Necessarily curves back along its previous path",
              "Switches to pointing toward the Sun",
              "Always lies along the ion tail’s exact line"
            ],
            "answer": 0,
            "evidence": "material extending generally ahead of its motion",
            "reasons": [
              "Dışa hareket ile Güneşten uzağa yönelen kuyruk önde kalabilir.",
              "Geçmiş yola zorunlu uyum yok.",
              "Güneşe doğru yönelme sonucu çıkarılmaz.",
              "İki kuyruk farklı doğrultularda olabilir."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "The “nucleus” in this passage is the comet’s",
            "options": [
              "The central icy body",
              "The surrounding gas cloud",
              "The curved dust tail",
              "The charged material in the ion tail"
            ],
            "answer": 0,
            "evidence": "its icy nucleus",
            "reasons": [
              "Nucleus buzlu merkez gövdedir.",
              "Bulut çevredeki coma.",
              "Toz kuyruğu çekirdekten ayrılmış madde.",
              "Yüklü gaz kuyruk bileşeni."
            ]
          }
        ]
      },
      {
        "title": "Repairs as Evidence of Everyday Value",
        "topic": "Repairs as Evidence of Everyday Value",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "material-evidence-interpretation",
        "text": "An object displayed in a museum may seem most informative when it is complete and undamaged. Yet an old repair can reveal choices that a perfect surface conceals. A patched cooking pot, for example, shows that someone decided to keep using an object rather than replace it. The repair records an action taken during the object’s working life, not merely damage that happened after it was discarded.\n\nSeveral explanations are possible. A replacement might have been costly or difficult to obtain. Alternatively, the object could have had a familiar shape that suited its owner’s needs, or it might have carried personal significance. The presence of a patch alone cannot establish which explanation is correct. Its position, the effort required to attach it, and the availability of comparable objects can help narrow the possibilities.\n\nWear around a repair provides another clue. If the repaired area became worn through further handling, the object was probably used after the repair. A patch with no such wear might have been applied shortly before the object was abandoned, though lack of visible wear is not proof of immediate abandonment. Repairs are thus evidence of decisions and continuing use, but they must be interpreted alongside the rest of an object’s physical history.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "Why does the author introduce a patched cooking pot?",
            "options": [
              "To show that repair preserves a decision made during use",
              "To show that an owner must have lacked a replacement",
              "To show that repair always restored an object’s original condition",
              "To show that personal significance can be read directly from a patch"
            ],
            "answer": 0,
            "evidence": "someone decided to keep using an object rather than replace it",
            "reasons": [
              "Tamir kullanmaya devam etme kararının izi.",
              "Yokluk nedenlerden biri olabilir, kesin değil.",
              "İlk haline tam dönüş iddia edilmiyor.",
              "Kişisel neden doğrudan kanıtlanamaz."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What would visible wear over a patched area most strongly support?",
            "options": [
              "Continued handling after the repair",
              "A higher original price than comparable pots",
              "Repair immediately after abandonment",
              "A sentimental rather than practical reason for repair"
            ],
            "answer": 0,
            "evidence": "used after the repair",
            "reasons": [
              "Yamanın üzerindeki aşınma sonraki kullanımı destekler.",
              "İlk fiyatı belirlemez.",
              "Terk sonrası hemen tamir kanıtı değil.",
              "Motivasyonu tek başına ayırmaz."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which conclusion cannot be drawn from a patch alone?",
            "options": [
              "The object received a physical intervention",
              "The damage was not simply left untouched",
              "The owner’s exact reason for choosing repair",
              "The object has traces of its working history"
            ],
            "answer": 2,
            "evidence": "cannot establish which explanation is correct",
            "reasons": [
              "Yama tamir müdahalesini gösterir.",
              "Hasara müdahale edilmiş.",
              "Kesin gerekçeyi yama tek başına vermez.",
              "Çalışma yaşamına ilişkin fiziksel iz sağlar."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Narrow the possibilities” means",
            "options": [
              "Reduce the range of plausible explanations",
              "Reduce the area covered by the patch",
              "Make each proposed explanation equally convincing",
              "Make the repaired object closer to its original shape"
            ],
            "answer": 0,
            "evidence": "help narrow the possibilities",
            "reasons": [
              "Bağlam olası açıklamaları daraltmaktır.",
              "Fiziksel yama boyutu değil.",
              "Eşit güçlendirme değil olasılıkları eleme.",
              "Nesneyi şekillendirme anlamı yok."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How does the final qualification about absent wear affect the argument?",
            "options": [
              "It keeps a tentative inference from becoming a certainty",
              "It shows that wear cannot provide any useful information",
              "It makes abandonment the only possible cause of repair",
              "It proves that all unused repairs were added much later"
            ],
            "answer": 0,
            "evidence": "lack of visible wear is not proof of immediate abandonment",
            "reasons": [
              "Aşınma yokluğu kesin terk kanıtı değildir.",
              "Var olan aşınma yararlı kalır.",
              "Terk tamirin tek nedeni olarak verilmez.",
              "Tarih hakkında bu kesinlik kurulmaz."
            ]
          }
        ]
      }
    ]
  },
  {
    "number": 5,
    "topic": "Coordinated flocks, language boundaries, and specialization",
    "words": [
      {
        "title": "Weights Beside a Loom",
        "topic": "Weights Beside a Loom",
        "level": "Orta",
        "intro": "Small clay weights can reveal how an ancient loom was used.",
        "body": "Weavers attached these objects along hanging threads so that tension remained steady during work. Different shapes could distribute weight across the fabric in different ways. A broken weight might be replaced without abandoning the whole loom. Because textiles rarely survive in damp soil, the weights sometimes provide clearer evidence than the cloth itself. Their arrangement can help archaeologists reconstruct a working space, although objects moved after abandonment may no longer occupy their original positions.",
        "notes": [
          "Attached: dokumacıların geçmişteki eylemi.",
          "Objects: these ile küçük ağırlıklara gönderme.",
          "Hanging: threads sözcüğünü niteler.",
          "So: sonuç bildiren so that bağlantısını başlatır.",
          "Tension: remained fiilinin öznesi.",
          "Steady: gerilimin korunmuş durumunu anlatır.",
          "Work: during sonrasında zaman aralığı.",
          "Shapes: different ile biçimler.",
          "Distribute: could sonrasında yalın fiil.",
          "Across: ağırlığın kumaşa yayılmasını bağlar."
        ]
      },
      {
        "title": "Names for Wandering Lights",
        "topic": "Names for Wandering Lights",
        "level": "Orta",
        "intro": "Early observers distinguished some bright objects from the familiar patterns of stars.",
        "body": "These objects slowly changed their positions against the distant constellations over successive nights. Their wandering paths attracted attention because most stars kept stable relationships with their neighbors. Observers recorded the movements before they understood the physical causes. Such records later provided evidence for new explanations of the sky. A traditional name can therefore preserve an old way of describing an appearance even after knowledge has changed. The history of a word and the history of an explanation need not move together.",
        "notes": [
          "Objects: these ile gezici parlak cisimler.",
          "Changed: slowly ile yavaş değişim fiili.",
          "Positions: their ile konumları.",
          "The: belirli arka planı tanımlar.",
          "Constellations: distant sıfatıyla takımyıldızlar.",
          "Successive: nights sözcüğünü niteler.",
          "Their: sonraki paths için sahiplik.",
          "Paths: wandering ile gezici güzergâhlar.",
          "Attention: attracted fiilinin nesnesi.",
          "Most: stars çoğul ismini niceler."
        ]
      },
      {
        "title": "An Auction in the Archive",
        "topic": "An Auction in the Archive",
        "level": "Orta",
        "intro": "Auction records can show what buyers paid for particular objects at particular moments.",
        "body": "Each entry usually names the object before listing its buyer and final price. Those details make separate transactions easier to compare across the record. However, the highest price does not necessarily identify the finest object. Bidders may have competed for personal reasons, and some valuable items may have attracted little attention. Historians also consider what was offered but remained unsold. A successful sale records a meeting between available objects and interested buyers, not a universal measure of quality.",
        "notes": [
          "Entry: each sonrasında tekil kayıt.",
          "Names: usually ile tekil özneye bağlı fiil.",
          "Object: the ile satış nesnesi.",
          "Listing: before sonrasında -ing biçimi.",
          "Buyer: its ile ilgili alıcı.",
          "Final: price sözcüğünü niteler.",
          "Those: önceki ad ve fiyat bilgilerine gönderme.",
          "Make: details çoğul öznesinin fiili.",
          "Transactions: separate sıfatıyla işlemler.",
          "To: easier to compare yapısını kurar."
        ]
      }
    ],
    "daily": [
      {
        "title": "The Hold Expires First",
        "topic": "The Hold Expires First",
        "format": "Library app alert",
        "level": "Orta",
        "text": "A requested book is waiting at East Branch until 6 p.m. Thursday. The branch is open until 8 p.m., but uncollected reservations are released at 6 so they can be reassigned before closing. If you cannot arrive by 6, select “Extend hold” in this app before noon Thursday. Extensions are available only when no other reader is waiting.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "Why would arriving at 7 p.m. Thursday be risky?",
            "options": [
              "The branch would already be closed",
              "The reservation might already have been released",
              "The app would charge for an extra hour",
              "The book could be collected only at another branch"
            ],
            "answer": 1,
            "evidence": "uncollected reservations are released at 6",
            "reasons": [
              "Şube sekize kadar açık.",
              "Bekletme altıda sona erer.",
              "Ek saat ücreti yok.",
              "Kitap East Branch konumunda."
            ]
          },
          {
            "skill": "detail",
            "prompt": "Under what condition can the hold be extended?",
            "options": [
              "The customer arrives after the branch closes",
              "No other reader is waiting for the book",
              "The request is made after noon Thursday",
              "The book has already been reassigned"
            ],
            "answer": 1,
            "evidence": "only when no other reader is waiting",
            "reasons": [
              "Kapanış sonrası geliş uzatma koşulu değil.",
              "Başka bekleyen olmaması gerekiyor.",
              "Öğleden önce istenmeli.",
              "Yeniden atanmış olması koşul değil."
            ]
          }
        ]
      },
      {
        "title": "Which Version Should Be Printed?",
        "topic": "Which Version Should Be Printed?",
        "format": "Email exchange",
        "level": "Orta",
        "text": "From: Sal\nThe booklet is nearly ready. I corrected the timetable in version 7, but the cover still has last year’s date. Please use the cover from version 6 and the inside pages from version 7.\n\nFrom: Iris\nUnderstood. Does the sponsor list on page 12 need updating?\n\nFrom: Sal\nVersion 7 already includes the new sponsor. Do not copy page 12 from the older file. I will check one assembled copy before you send the full order to the printer.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "Which combination does Sal request?",
            "options": [
              "Version 7’s cover and version 6’s inside pages",
              "Version 6’s cover and version 7’s inside pages",
              "All pages from version 6",
              "All pages from version 7 without changes"
            ],
            "answer": 1,
            "evidence": "cover from version 6 and the inside pages from version 7",
            "reasons": [
              "Kapak ve iç sayfa sırası ters.",
              "İstenen birleşim tam bu.",
              "İç sayfalarda güncellemeler kaybolur.",
              "Yeni kapağın tarihi yanlış."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why should page 12 come from version 7?",
            "options": [
              "Its sponsor information is more current",
              "It contains the cover date that Sal wants",
              "It is the only page Sal plans to inspect",
              "Its timetable is no longer needed"
            ],
            "answer": 0,
            "evidence": "Version 7 already includes the new sponsor.",
            "reasons": [
              "Yeni sponsor yalnız güncel dosyada belirtiliyor.",
              "Kapak ayrı dosyadan alınacak.",
              "Kontrol birleştirilmiş kopyanın tamamına yönelik.",
              "Sayfanın sponsor listesi olduğu belirtiliyor."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What must happen before the full printing order is sent?",
            "options": [
              "Iris must remove the newest sponsor",
              "Sal must inspect a combined copy",
              "The timetable must be copied from version 6",
              "Both files must be sent to last year’s sponsors"
            ],
            "answer": 1,
            "evidence": "check one assembled copy before you send the full order",
            "reasons": [
              "Yeni sponsor korunacak.",
              "Birleştirilmiş örnek onayı bekleniyor.",
              "Güncel çizelge yedinci sürümde.",
              "Sponsorlarla dosya paylaşımı istenmiyor."
            ]
          }
        ]
      },
      {
        "title": "Pay for Time, Not for Copies",
        "topic": "Pay for Time, Not for Copies",
        "format": "Study-room notice",
        "level": "Başlangıç",
        "text": "The North Annex recording room can be reserved for $4 per hour. Recording equipment is included, but users must supply a storage drive and copy their files before the reservation ends. Files left on the room computer are deleted each evening. Staff cannot recover deleted files. A free ten-minute equipment demonstration is available before your first paid booking.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What does the hourly fee include?",
            "options": [
              "A storage drive to keep",
              "Use of the room’s recording equipment",
              "Recovery of files deleted that evening",
              "Extra copying time after the reservation"
            ],
            "answer": 1,
            "evidence": "Recording equipment is included",
            "reasons": [
              "Bellek kullanıcıdan isteniyor.",
              "Cihaz kullanımı ücretin içinde.",
              "Silinen dosya kurtarılmıyor.",
              "Kopyalama süre bitmeden yapılmalı."
            ]
          },
          {
            "skill": "inference",
            "prompt": "What should a user do to avoid losing a recording?",
            "options": [
              "Copy it to a personal drive before the booked time ends",
              "Leave it on the room computer until the next visit",
              "Ask staff to recover it after the evening deletion",
              "Use the free demonstration instead of a storage drive"
            ],
            "answer": 0,
            "evidence": "copy their files before the reservation ends",
            "reasons": [
              "Kişisel sürücüye zamanında kopyalama gerekir.",
              "Akşam dosyalar silinir.",
              "Personel kurtaramaz.",
              "Tanıtım veri saklamanın yerine geçmez."
            ]
          }
        ]
      },
      {
        "title": "The Forecast Changes the Route",
        "topic": "The Forecast Changes the Route",
        "format": "Walking-club update",
        "level": "Orta",
        "text": "Saturday’s coastal walk will go ahead, but the exposed cliff section has been removed from the route because strong winds are forecast. We will use the inland path instead. Meet at the original bus stop at 9:15 and bring the packed lunch requested earlier. The shorter route finishes at the same village, so return bus tickets remain valid. Anyone who prefers not to join may transfer the booking to next month’s walk by contacting Mira before Friday at 5 p.m.",
        "questions": [
          {
            "skill": "purpose",
            "prompt": "What is the main purpose of the update?",
            "options": [
              "To announce the cancellation of Saturday’s walk",
              "To explain a weather-related route change and the available choices",
              "To move the meeting point to a different village",
              "To ask all walkers to buy new return tickets"
            ],
            "answer": 1,
            "evidence": "the exposed cliff section has been removed from the route",
            "reasons": [
              "Yürüyüş yapılacak.",
              "Hava nedeniyle rota ve katılım seçeneği açıklanıyor.",
              "Buluşma aynı durakta.",
              "Dönüş biletleri geçerli kalıyor."
            ]
          },
          {
            "skill": "relation",
            "prompt": "Why do the return tickets remain valid?",
            "options": [
              "The revised route ends in the originally planned village",
              "The forecast guarantees calm weather by the afternoon",
              "The club has moved the walk to next month",
              "The return bus will collect people at every point on the cliff"
            ],
            "answer": 0,
            "evidence": "finishes at the same village",
            "reasons": [
              "Bitiş noktası değişmediği için bilet aynı.",
              "Sakin hava garantisi verilmedi.",
              "Yürüyüş bu cumartesi devam ediyor.",
              "Böyle toplama düzeni belirtilmedi."
            ]
          },
          {
            "skill": "detail",
            "prompt": "What option is available to someone who decides not to participate?",
            "options": [
              "Receive a transfer to next month by contacting Mira before the deadline",
              "Join without a packed lunch at a later starting time",
              "Use the cliff path independently under the same booking",
              "Change the return ticket automatically after Friday evening"
            ],
            "answer": 0,
            "evidence": "transfer the booking to next month’s walk",
            "reasons": [
              "Son tarihten önce bildirimle sonraki aya aktarım var.",
              "Saat ve öğle yemeği isteği korunuyor.",
              "Uçurum rotası programdan kaldırıldı.",
              "Otomatik bilet değişimi belirtilmedi."
            ]
          }
        ]
      }
    ],
    "academic": [
      {
        "title": "A Flock Without a Director",
        "topic": "A Flock Without a Director",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "decentralized-coordination",
        "text": "A flock of birds can change direction so smoothly that it appears to be following a single leader’s instructions. Yet coordinated movement can emerge from interactions among nearby individuals. Each bird adjusts its motion in response to its neighbors, maintaining separation while remaining aligned with the group. Repeated across many individuals, these local adjustments produce a visible pattern at the scale of the whole flock.\n\nThe distinction between local rules and a global pattern is important. A bird does not need to calculate the outline of the flock or monitor every other member. Information can spread as one individual’s change influences nearby birds, whose responses influence still others. The resulting movement can look purposeful from a distance even when no bird possesses a complete plan for the group.\n\nThis explanation does not mean that all species follow identical rules, or that every individual always has equal influence. The number of neighbors attended to and the strength of responses can differ. Wind, obstacles, and the threat of predators also affect movement. The central insight is more limited: impressive group coordination does not by itself prove centralized control. To understand a collective pattern, researchers must investigate the interactions that generate it.",
        "questions": [
          {
            "skill": "inference",
            "prompt": "What observation would be compatible with the explanation in the passage?",
            "options": [
              "Individuals turn after responding to changes among nearby birds",
              "Each bird monitors the full flock before making a local turn",
              "The same director must start every group change in direction",
              "Birds maintain coordination by ignoring neighboring adjustments"
            ],
            "answer": 0,
            "evidence": "interactions among nearby individuals",
            "reasons": [
              "Komşu etkileşimi açıklamayı destekler.",
              "Bütün sürüyü izleme zorunlu değil.",
              "Tek yönetici sonucu gerekli değil.",
              "Yerel uyarlamalar açıklamanın temeli."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author distinguish a local rule from a global pattern?",
            "options": [
              "To explain coordinated motion without a complete group plan",
              "To show that a group plan must precede each local response",
              "To equate the number of neighbors with the size of the flock",
              "To claim that local adjustments produce identical flocks everywhere"
            ],
            "answer": 0,
            "evidence": "no bird possesses a complete plan for the group",
            "reasons": [
              "Yerel kararlar bütünsel düzen yaratabilir.",
              "Tam planın gerekli olmadığı söylenir.",
              "Komşu sayısı ile sürü boyutu eşitlenmez.",
              "Tür ve ortam farkları ayrıca korunur."
            ]
          },
          {
            "skill": "negative",
            "prompt": "Which conclusion goes beyond what the author claims?",
            "options": [
              "Nearby movements can affect an individual’s response",
              "A smooth group turn need not have a single director",
              "All species use precisely the same interaction rules",
              "Wind and obstacles can influence collective movement"
            ],
            "answer": 2,
            "evidence": "does not mean that all species follow identical rules",
            "reasons": [
              "Bu yerel mekanizmanın kendisi.",
              "Merkezî kontrol zorunlu değil.",
              "Bütün türlere aynı kurallar özellikle reddediliyor.",
              "Ortam etkileri açıkça var."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Aligned” most nearly means",
            "options": [
              "Facing a similar direction",
              "Keeping exactly equal spacing",
              "Changing position at the same instant",
              "Following the same permanent leader"
            ],
            "answer": 0,
            "evidence": "remaining aligned with the group",
            "reasons": [
              "Aligned yön uyumunu anlatır.",
              "Eşit aralık daha özel, söylenmeyen koşul.",
              "Tam eşzamanlılık anlamı yok.",
              "Kalıcı lider gerektirmez."
            ]
          },
          {
            "skill": "relation",
            "prompt": "What role does the final paragraph play?",
            "options": [
              "It limits the explanation without discarding its central claim",
              "It makes species differences evidence against every local rule",
              "It replaces interaction rules with a fixed environmental cause",
              "It treats equal influence as a requirement of every flock"
            ],
            "answer": 0,
            "evidence": "The central insight is more limited",
            "reasons": [
              "Tür ve çevre farkları tanınıp ana çıkarım korunuyor.",
              "Farklılık yerel mekanizmayı tümden çürütmez.",
              "Çevre tek sabit nedene indirgenmiyor.",
              "Eşit etki zorunluluğu reddediliyor."
            ]
          }
        ]
      },
      {
        "title": "Why Dialect Boundaries Rarely Coincide",
        "topic": "Why Dialect Boundaries Rarely Coincide",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "classification-and-continuum",
        "text": "A dialect map can draw a line around the area where people use a particular pronunciation or word. Such a line is useful, but it should not automatically be treated as the border of an entire dialect. The boundary for one feature may lie in a different place from the boundary for another. A village can share a vowel sound with communities to its north while sharing a common word with those to its south.\n\nLinguists therefore compare several features rather than relying on a single striking expression. Where many boundaries cluster, they may support a meaningful distinction between regional varieties. Elsewhere, gradual transitions make a sharp dividing line less convincing. Travel, settlement, and social contact can carry different features across the landscape at different rates.\n\nA map also simplifies variation within each location. Older and younger speakers, or people in different social networks, may not speak alike. A survey recording one person per village can show a broad geographical tendency while missing that internal diversity. Dialect maps are consequently best understood as representations of selected evidence. They help reveal patterns, but the neatness of a printed boundary should not be confused with complete uniformity on either side.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What does the village example illustrate?",
            "options": [
              "One place can share different features with different neighbors",
              "A shared word necessarily produces a shared vowel pattern",
              "A shared vowel proves that every dialect feature is identical",
              "A feature’s boundary must remain fixed across generations"
            ],
            "answer": 0,
            "evidence": "share a vowel sound with communities to its north",
            "reasons": [
              "Sözcük ve ses sınırları farklı olabilir.",
              "İki özellik birbirini belirlemiyor.",
              "Tek ses tüm lehçeyi eşitlemez.",
              "Tarihsel sabitlik iddia edilmiyor."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Which situation would most strongly support a regional dialect boundary?",
            "options": [
              "Several feature boundaries cluster in the same region",
              "One striking word is recorded in a single village",
              "A single speaker’s pronunciation changes during an interview",
              "A map includes more villages but only one feature"
            ],
            "answer": 0,
            "evidence": "Where many boundaries cluster",
            "reasons": [
              "Birçok sınırın kümelenmesi bölge ayrımını destekler.",
              "Tek özellik tüm ayrım için zayıf.",
              "Tek kişinin durumu bölgesel sınır kurmaz.",
              "Yalnız tek özellik temel sınırı güçlendirmez."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why does the author discuss a survey of one person per village?",
            "options": [
              "To show how broad coverage can miss variation within each location",
              "To show why geographical patterns have no linguistic value",
              "To show that one older resident represents every local network",
              "To show why pronunciation should be mapped without vocabulary"
            ],
            "answer": 0,
            "evidence": "missing that internal diversity",
            "reasons": [
              "Bir yerden tek kişi iç çeşitliliği kaçırabilir.",
              "Geniş coğrafi eğilim yine yararlı.",
              "Yaş ve sosyal ağ farkları vurgulanıyor.",
              "Özellikleri birlikte incelemek öneriliyor."
            ]
          },
          {
            "skill": "vocabulary",
            "prompt": "“Uniformity” here refers to",
            "options": [
              "Complete similarity",
              "A shared historical origin",
              "A gradual transition",
              "A cluster of boundaries"
            ],
            "answer": 0,
            "evidence": "complete uniformity on either side",
            "reasons": [
              "Uniformity tam bir örneklik/aynılık.",
              "Ortak köken değil mevcut aynılık.",
              "Geçiş çeşitlilik durumudur.",
              "Sınır kümesinin adı değil."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "How should a dialect map be read?",
            "options": [
              "As selected evidence simplified into geographical patterns",
              "As a complete record of every speaker within each boundary",
              "As a distinction that can be established from one feature alone",
              "As a pattern unaffected by travel or social relationships"
            ],
            "answer": 0,
            "evidence": "representations of selected evidence",
            "reasons": [
              "Seçilen kanıtla yapılan sadeleştirilmiş temsil.",
              "İç farkların kaybolabileceği söyleniyor.",
              "Tek özellik yeterli değil.",
              "Temas farklı özellikleri taşıyabilir."
            ]
          }
        ]
      },
      {
        "title": "The Cost of Doing Everything Yourself",
        "topic": "The Cost of Doing Everything Yourself",
        "format": "Academic passage",
        "level": "İleri",
        "structure": "comparative-advantage",
        "text": "A person who is better at two tasks than a neighbor can still benefit from exchanging work with that neighbor. This claim seems surprising only if productivity is considered without its alternative uses. The relevant question is not simply who can make more of each product, but what each person gives up when choosing one task rather than the other. Economists call that forgone alternative an opportunity cost.\n\nSuppose Lina can produce both bread and baskets more quickly than Omar. If her advantage in bread making is much greater, spending an hour on baskets means giving up a relatively large amount of bread. Omar may give up less bread to produce a basket, even though he works more slowly at both tasks. If each specializes in the task with the lower opportunity cost and they exchange products, their combined output can increase.\n\nThis reasoning identifies a possible gain, not a guarantee that every trade arrangement benefits everyone equally. The terms of exchange matter, and learning a new task or transporting goods can have costs. Nevertheless, absolute skill differences alone do not determine whether exchange is useful. The comparison must include what alternative production is sacrificed by each participant.",
        "questions": [
          {
            "skill": "detail",
            "prompt": "What is an opportunity cost in the passage?",
            "options": [
              "Alternative production sacrificed by a choice",
              "The total goods produced after exchange",
              "The money charged for a completed product",
              "The time spent learning a different occupation"
            ],
            "answer": 0,
            "evidence": "what each person gives up when choosing one task",
            "reasons": [
              "Seçim nedeniyle vazgeçilen alternatif üretim.",
              "Toplam çıktı fırsat maliyeti değil.",
              "Nakit fiyatla aynı kavram değil.",
              "Öğrenme ayrı maliyet olabilir."
            ]
          },
          {
            "skill": "inference",
            "prompt": "Why might Omar be the better choice for making baskets in the example?",
            "options": [
              "He may give up less bread for each basket",
              "He must make more baskets per hour than Lina",
              "He may give up more bread because he works slowly",
              "He must be equally productive at the two tasks"
            ],
            "answer": 0,
            "evidence": "Omar may give up less bread to produce a basket",
            "reasons": [
              "Düşük fırsat maliyeti uygun uzmanlığı belirler.",
              "Mutlak hız üstünlüğü gerekli değil.",
              "Daha fazla vazgeçme avantaj oluşturmaz.",
              "İki işte eşit verim şartı yok."
            ]
          },
          {
            "skill": "purpose",
            "prompt": "Why are transport and learning costs mentioned?",
            "options": [
              "To show why potential gains may be reduced in practice",
              "To show that all exchanges require equal transport distances",
              "To show that only learned skills have opportunity costs",
              "To show why gains depend solely on absolute productivity"
            ],
            "answer": 0,
            "evidence": "not a guarantee that every trade arrangement benefits everyone equally",
            "reasons": [
              "Teorik kazanç uygulanırken ek maliyetlerle sınırlanır.",
              "Eşit mesafe koşulu verilmiyor.",
              "Fırsat maliyeti öğrenmeyle sınırlı değil.",
              "Mutlak verimin tek başına yeterli olmadığı ana iddia."
            ]
          },
          {
            "skill": "relation",
            "prompt": "How does the example challenge an explanation based only on absolute skill?",
            "options": [
              "A slower worker may still have a lower opportunity cost",
              "A faster worker necessarily gives up less of every product",
              "Both workers must sacrifice the same amount of bread",
              "Specializing removes the need to compare alternative outputs"
            ],
            "answer": 0,
            "evidence": "even though he works more slowly at both tasks",
            "reasons": [
              "İki işte yavaş kişi de karşılaştırmalı avantaja sahip olabilir.",
              "Mutlak hız ile fırsat maliyeti karıştırılıyor.",
              "Alternatif kayıplar farklı olabilir.",
              "Uzmanlık o karşılaştırmaya dayanır."
            ]
          },
          {
            "skill": "main-idea",
            "prompt": "Which comparison is essential to the argument?",
            "options": [
              "What each person gives up by selecting one task",
              "What each person produces when doing both tasks alone",
              "How much money each person earned before the exchange",
              "How long each person has preferred one product to the other"
            ],
            "answer": 0,
            "evidence": "alternative production is sacrificed by each participant",
            "reasons": [
              "Esas karşılaştırma alternatif üretim kaybıdır.",
              "Tek başına toplam üretim mutlak üstünlüğe bakar.",
              "Önceki parasal gelir ölçüt değil.",
              "Tercih süresi belirtilmiyor."
            ]
          }
        ]
      }
    ]
  }
];
