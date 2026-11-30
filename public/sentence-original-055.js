import {q} from './sentence-authoring.js';
import {addReviewedSentenceOrders} from './sentence-alternatives-047-055.js';

const id='writing-sentence-balanced-055';
const items=[
 q('The new thermometer and the old one show different readings. Neither has been tested yet.',
  'Would|it|help|to|compare|both|readings|with|a reference thermometer','Karşılaştırma',
  'Compare both readings with a reference thermometer, iki ölçümü güvenilir bir ölçümle karşılaştırmayı önerir.',
  {suffix:'?',extra:'reliable'}),
 q('The aquarium lights went out during the tour, and nobody told me why.',
  'you|know|whether|the|timer|was|reset|after|the outage','Dolaylı soru ve edilgen',
  'Whether the timer was reset, dolaylı sorudur. Was reset edilgendir.',{prefix:'Did',suffix:'?',extra:'did'}),
 q('We are keeping the new fish apart until Thursday.',
  'The|smaller|tank|is|being|used|to|keep|them|separate','Süreç bildiren edilgen',
  'Is being used, tankın şu anda bu amaçla kullanıldığını belirtir.',{extra:'already cleaned'}),
 q('I can no longer read the feeding instructions on this container.',
  'Could|you|print|a|fresh|label|instead of|guessing|the|amount','Instead of ve -ing',
  'Instead of guessing, miktarı tahmin etmekten kaçınmayı önerir.',{suffix:'?',extra:'guess'}),
 q('The technician ordered a seal from another branch. Our spare seal does not fit.',
  'replace|the|leaking|seal|once|has|brought|the|right one','Zaman yan cümlesi',
  'Once the technician has brought, onarımın ne zaman yapılabileceğini belirtir.',
  {prefix:'We can',layout:[0,1,2,3,4,'the technician',5,6,7,8],extra:'before'}),
 q('Please use the opening on the left. The one on the right is jammed.',
  'You|can|reach|the|handle|through|the|opening|on|the left','Yer ve yön',
  'Through the opening, tutamağa hangi açıklıktan ulaşılacağını belirtir.',{extra:'right'}),
 q('The tray next to the filter feels damp, but I cannot see a drip.',
  'A|dry|towel|underneath|might|make|a|small|leak|easier to spot','Make + nesne + sıfat',
  'Make a small leak easier to spot, küçük bir sızıntının fark edilmesini kolaylaştırmayı anlatır.'),
 q('We need to open one of these three bags now. The supervisor set aside one for our morning shift.',
  'Which|bag|did|she|say|the|morning|team|should|use','İç içe soru',
  'Which bag, use fiilinin nesnesidir. The morning team should use, içteki cümlenin düz sırasını korur.',
  {suffix:'?',extra:'put away'}),
 q('The new filter is running smoothly now. Do we still need the spare?',
  'I|would|keep|it|nearby|rather|than|send|it|back','Rather than karşılaştırması',
  'Rather than send it back, iade etmeye karşı bir seçenek sunar.'),
 q('Both measuring cups are clean. I need one for a very small amount.',
  'The|narrower|one|would|make|it|easier|to|measure|accurately','Make it easier',
  'Make it easier to measure, ölçümün daha kolay yapılacağını belirtir.'),
];

export const aquariumSentenceSet={
 id,title:'Keeping an Aquarium Running',topic:'Keeping an Aquarium Running',taskId:'writing.sentence',
 contentVersion:1,status:'published',seconds:360,timerSeconds:360,mixedStructure:true,practiceLevel:'Orta',
 originalBatch:'2026-11-18-replacement',
 difficultyNote:'045–054 güncellemesiyle aynı çalışma biçimi. ETS zorluk ölçümü değildir.',
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-18',method:'Özgün yazım ve editoryal cevap anahtarı incelemesi.'},
 items:items.map((item,i)=>({...addReviewedSentenceOrders(item,55,i+1),id:id+'-q'+String(i+1).padStart(2,'0'),contentVersion:1})),
};
