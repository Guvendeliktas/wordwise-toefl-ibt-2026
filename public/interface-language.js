const editorial = {
  'Reading çalışma alanı':'Reading practice','Fikrini yaz. Nedenini öğren.':'Write and revise','Dinle. Söyle. Yeniden dene.':'Speaking practice','Nerede güçlüsün, sırada ne var?':'Your progress across sections',
  'Yeni':'New','metin':'passages','Kurulum eksik':'Setup required','özgün alıştırma':'exercises','Alıştırmaları aç':'Open exercises','Kaynak havuzu ve yöntem':'Sources and scoring','yerel':'local','ChatGPT hesabınla Codex bağlantısı hazır.':'Codex is signed in and ready.','Reading pilotu':'Reading practice','denemesi':'tests','mülakat':'interviews','cümle':'sentences','set':'sets',
  'Tümü':'All','Başlangıç':'Beginner','Orta':'Intermediate','İleri':'Advanced','Zor':'Advanced','Kolay':'Easy',
  'Ayarlar ve içerik':'Settings and content','İlerlemem':'My progress','Çalışma bölümleri':'Practice sections',
  'Ana gezinme':'Main navigation','Hata defterim':'Mistake notebook','Yeni çalışma planı':'Practice library',
  'Çalışma rotam':'Study plan','Kelime defterim':'Vocabulary notebook','Genel değerlendirme':'Performance overview',
  'Genel bakış':'Overview','Çalışma alanım':'My workspace','TOEFL çalışma alanın':'TOEFL practice',
  'Kelimeleri tamamla.':'Complete the words.','Bağlamı yakala.':'Read for context.',
  'Çalışmaya başla':'Start practice','Formatı tanı':'About the format','Alıştırma kütüphanesi':'Practice library',
  'Eksik harflerden tam anlama. Kendi hızında çalış,':'Fill in the missing letters at your own pace,',
  'nedenini öğren, zorlandığın kelimelere geri dön.':'then review the words you found difficult.',
  '2026 formatı':'2026 format','Küçük adımlar, kalıcı ilerleme':'Independent practice',
  'Kaynak kütüphanesi':'Sources','Kaynak havuzu':'Sources','Bölümler':'Sections','İpucu göster':'Show hint',
  'Bir konu seç. Her paragrafta 10 kelimeyi tamamla.':'Choose a topic and complete ten words in each passage.',
  'Devam et':'Continue','Başla':'Start','Tamamlandı':'Completed','Geri':'Back','Sonucu gör':'View result',
  'En fazla 300 paragraf içeren bir liste gerekli.':'Choose a list containing at most 300 passages.',
  'Zorluk: Başlangıç, Orta veya İleri olmalı.':'Choose Beginner, Intermediate or Advanced.',
  'kelime':'words','paragraf':'passages','boşluk':'gaps','soru':'questions','saniye':'seconds',
  'Konu':'Topic','Metin':'Text','Kaydet':'Save','Kapat':'Close','Sonraki':'Next','Önceki':'Previous'
};

export function startEnglishInterface(generated) {
  const dictionary = new Map(Object.entries({...generated, ...editorial}));
  const attrs = ['placeholder','title','aria-label'];
  const skip = 'textarea,script,style,code,pre,[contenteditable=true],[lang=en]:not(html)';
  const translated = new WeakMap();
  const fragments = [...dictionary.keys()].filter(k => k.length >= 3 && k.length < 240)
    .sort((a,b) => b.length-a.length);
  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern = new RegExp('(?<![\\p{L}])(?:'+fragments.map(escapeRegex).join('|')+')(?![\\p{L}])','gu');
  function label(value) {
    const trimmed = value.trim();
    if (!trimmed) return value;
    if (dictionary.has(trimmed)) return value.replace(trimmed, () => dictionary.get(trimmed));
    if (!/[şğüıöçİŞĞÜÖÇ]|\b(?:Orta|Yeni|pilotu|metin|kelime|hedef|saniye|soru|paragraf)\b/u.test(value)) return value;
    return value.replace(pattern, match => dictionary.get(match));
  }
  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest(skip) || translated.get(node) === node.data) return;
      const next = label(node.data);
      if (next !== node.data) {
        if(node.parentElement?.matches('option:not([value])')) node.parentElement.value=node.parentElement.textContent;
        translated.set(node,next);
        node.data = next;
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(skip)) return;
    for(const attr of attrs) {
      const current=node.getAttribute(attr);
      if(current) {
        const next=label(current);
        if(next!==current)node.setAttribute(attr,next);
      }
    }
    for(const child of node.childNodes)translate(child);
  }
  translate(document.body);
  new MutationObserver(records => {
    for(const r of records) {
      if(r.type==='childList')r.addedNodes.forEach(translate);
      else translate(r.target);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
}

