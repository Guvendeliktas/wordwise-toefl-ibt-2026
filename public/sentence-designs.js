// Editorial areas, not ETS categories or a fixed question generator.
// Subskills can recur naturally; no quota of distinct grammar types is imposed.
export const sentenceFamilies=[
 {id:'statement',role:'core',label:'Bildirme',focus:'Özne-yüklem sırası; zaman, uyum ve edilgenlik'},
 {id:'negative',role:'core',label:'Olumsuzluk',focus:'Not/no, not yet/no longer ve olumsuzluğun kapsamı'},
 {id:'yes-no',role:'core',label:'Yes/no sorusu',focus:'Be/do/have/modal ve özne sırası'},
 {id:'wh',role:'core',label:'Wh sorusu',focus:'Özne sorusu ile diğer wh sorularının farkı'},
 {id:'embedded',role:'core',label:'Dolaylı soru',focus:'Bildirmede veya ana soru içinde düz yan cümle sırası; wh-mastar'},
 {id:'relative',role:'core',label:'İlgi cümlesi',focus:'Özne/nesne, whose ve yer-zaman niteleyicileri'},
 {id:'comparison',role:'support',label:'Karşılaştırma ve derece',focus:'Than, as ... as, too/enough, tercih'},
 {id:'complement',role:'support',label:'Fiil tamamlayıcıları',focus:'To-mastar, -ing, edat, nesne ve yalın fiil'},
 {id:'clause',role:'support',label:'Yan cümle ilişkisi',focus:'Zaman, neden, karşıtlık ve koşul'},
 {id:'parallel',role:'support',label:'Paralel yapı ve bağlama',focus:'And/but/so, both/neither ve aynı işlevdeki ögeler'}
];
export const sentenceDesignSelection={
 minFamiliesPerSet:6,maxSameFamilyPerSet:3,
 policy:'Sabit soru-numarası/gramer eşlemesi ve sözcük değiştiren şablon üretimi yok. 50 veya başka bir sayıya ulaşmak için alt türler çoğaltılmaz. Tekrar sayısına değil, aynı sıralama kararının yığılmasına bakılır.',
 difficulty:'Ana karara eklenen bir ikincil karar, parça sınırları ve sabit ipuçları birlikte değerlendirilir. Uzunluk tek başına zorluk değildir. Bu ölçütler yerel editoryal tercihtir, ETS kotası değildir.'
};
