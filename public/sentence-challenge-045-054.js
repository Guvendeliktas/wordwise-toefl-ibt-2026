import {novemberOriginalSentenceSets} from './sentence-original-045-054.js';
import {addReviewedSentenceOrders} from './sentence-alternatives-047-055.js';

// Each extra fits a plausible position. The dialogue rules out its reading, or
// the remaining pieces rule it out when the whole sentence is assembled.
const changes={
 45:{
  3:['three','The cart has room for two frames at most. Can we move our pair of wide frames together?'],
  7:['before','The curator says the print must stay in its frame until there is a clean surface to put it on.'],
  8:['one end','The top edge needs a clip on both sides, right?'],
  10:['by bicycle','The bike rack is broken. How can I take this print to the gallery without risking a fall?'],
 },
 46:{
  1:['soon'],
  2:['after','The switches look alike. I want to make sure we choose the right model without having to take it out again.'],
  3:['switched off','Is there anything left to do with these hand tools before we close?'],
  9:['after','The drill is gone, but the sign-out sheet is still blank.'],
 },
 47:{
  1:['away from the','Can we see through these thin paper packets to check what is inside?'],
  4:['under','The small packets keep getting hidden. Can we display them on a separate surface?'],
  5:['per day','I want to limit what someone can take each time without stopping them from coming back later today.'],
  6:['filled','Where can we put the spare envelopes for people to fill? There is room for a basket by the door.'],
 },
 48:{
  2:['after','The guest can stay for only half the program, and several listeners have questions for her.'],
  4:['silently','I have never introduced a guest on air. How can I check what my introduction actually sounds like?'],
  6:['before','Can you repeat the announcement when the final song is over?'],
  8:['broadcast','I found an interview in the archive. Could this be the field recording that never went on air?'],
 },
 49:{
  6:['blocked','Why is there a red tag on the drying rack? Is it marking the free shelf?'],
  8:['warm','The instructor asked us to keep the brushes away from heat.'],
  9:['starts','The morning group has the only wheel. I need to wait until they are done with it.'],
  10:['out of','These handles fall off unless I attach them securely to the clay.'],
 },
 50:{
  4:['before','Please leave the boxes in the hall until everyone has finished looking through them.'],
  6:['new','This scarf has holes and frayed edges. Should we still display it with the donations?'],
  8:['move','People cannot find the mirrors. Could a sign direct them there without moving anything?'],
  9:['behind','Where should I hang these empty hangers so people can use them in the fitting area?'],
 },
 51:{
  3:['to the right','The tripod is already too far to the right. How can I point the telescope through that gap?'],
  6:['while','How close should I put my eye? The guide says never to touch the lens.'],
  7:['combined','Your notes from different observations keep getting mixed up. Why did you bring another notebook?'],
  10:['larger','The large telescope took too long to pack away. Can we bring something easier to handle next time?'],
 },
 52:{
  3:['permanent','The new signs are coming tomorrow. We need something to display just for today.'],
  5:['small enough','Can this container hold an entire bag of dry rice without overflowing?'],
  6:['plates','The plates are clean. The visitors are still cooking with the trays that need washing.'],
  10:['above','The bigger utensils do not fit in this shallow drawer. Could they go in the rack next to the stove?'],
 },
 53:{
  3:['clear plastic','A bright patch of sunlight is showing in the shot. We need to stop the light getting through.'],
  5:['later shots','Someone moved the tripod during our break. We need the camera to match what we have already filmed.'],
  6:['sit','The figures all stand upright in this shot. Why did you mark their positions on the floor?'],
  10:['same','My memory card is almost full, and the drive holding the other footage is full too.'],
 },
 54:{
  4:['accidentally'],
  5:['faster','We keep losing the rhythm in the last eight bars at full speed. What should we try?'],
  6:['blocked','I can put the stands in either corner. We just have to leave the emergency exit usable.'],
  9:['loosen','The stand keeps sliding down because its knob is loose.'],
 },
};
const repairCafeAlternatives={
 3:[[0,1,2,3,4,7,6,9],[0,1,2,3,4,9,6,7],[0,1,2,3,4,7,6,5]],
 6:[[0,2,1,3,4,5,6,7,8,9]],
 10:[[0,1,2,6,4,5,3]],
};
const repairCafeNotes={
 3:' El aletleri elektrikliyse switched off ile kurulan dizilişler de kapanış bağlamında uygundur.',
 6:' First, heater önüne geldiğinde ilk ısıtıcıyı belirtir. Bağlam bu okumaya da izin verir.',
 10:' Diğer dizilişte them, önceki cümlede geçen handles sözcüğüne dönebilir.',
};

export const challengeSentenceSets=novemberOriginalSentenceSets.map(set=>{
 const number=Number(set.id.slice(-3));
 const changesForSet=changes[number];
 return {
  ...set,
  contentVersion:2,
  difficultyNote:'Aynı süre ve cümle yapılarıyla daha yakın çeldiriciler. Yaklaşık 75/100 editoryal hedef, ETS zorluk ölçümü değildir.',
  items:set.items.map((item,i)=>{
   const change=changesForSet[i+1];
   const alternatives=number===46?repairCafeAlternatives[i+1]:undefined;
   const [extra,context=item.context]=change||[];
   const revised=extra?{...item,context,chunks:[...item.chunks,extra],contentVersion:2}:item;
   if(!alternatives)return addReviewedSentenceOrders(revised,number,i+1);
   return {...revised,alternatives:[...(item.alternatives||[]),...alternatives],explanation:item.explanation+repairCafeNotes[i+1]};
  }),
 };
});
