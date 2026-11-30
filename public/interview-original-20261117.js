// Independently authored after reviewing ETS Practice Tests 1 and 2.
// Functions describe editorial variety; they are not an official taxonomy.
const rows=[
 ['Getting Ready in the Morning','morning routines',[
  ['personal','To begin, what do you usually do during the first hour after you wake up? Describe something that helps you get ready for the day.'],
  ['preference','On a day without work or classes, would you rather get up at your usual time or sleep later? Explain what makes that choice work for you.'],
  ['advice','Imagine a friend often leaves home late in the morning. What practical change would you suggest, and how could it help?'],
  ['broader-opinion','Some schools begin classes later to give students more time to sleep. Do you think a later start can improve students\u2019 learning? Explain your view.']]],
 ['Welcoming a New Neighbor','welcoming new neighbors',[
  ['personal','Think about the people who live near you. How do neighbors usually get to know each other in your area? Describe something you have noticed.'],
  ['past-experience','Tell me about a time you were new to a place and someone helped you feel welcome. What did that person do?'],
  ['broader-opinion','Should apartment buildings organize occasional events for residents to meet? Explain what difference those events might make.'],
  ['prediction','As more people work from home, how do you think relationships between neighbors might change? Give a reason for your prediction.']]],
 ['A Short Break During the Day','taking short breaks',[
  ['personal','When you have been studying or working for a while, how do you usually take a short break? Describe what you do and how you feel afterward.'],
  ['broader-opinion','Some people feel guilty about resting while they still have work to finish. Do you think taking a break can be part of working responsibly? Explain.'],
  ['preference','During a short break, would you rather step outside or stay indoors and do something relaxing? Explain why that option appeals to you.'],
  ['advice','A classmate spends every break checking messages and returns feeling distracted. What could the classmate try instead, and why might it help?']]],
 ['Choosing a Gift','giving gifts',[
  ['personal','When you choose a gift for someone you know well, what do you usually consider? Describe how you decide what would suit that person.'],
  ['preference','Would you rather receive a useful object or an experience, such as tickets to an event? Explain your preference with an example.'],
  ['broader-opinion','Do you think people sometimes feel too much pressure to spend money on gifts? Explain why that pressure may matter.'],
  ['prediction','How might online shopping change the way people give gifts in the future? Describe a change you think is likely.']]],
 ['Growing Something at Home','growing plants at home',[
  ['personal','Have you or someone you know ever looked after a plant? Describe what caring for it involved, or what you would like to try growing.'],
  ['advice','Someone with very little space wants to start growing plants at home. What would you suggest they do first? Explain your suggestion.'],
  ['prediction','Do you think growing food in small home gardens will become more common? Explain what could encourage people to try it.'],
  ['broader-opinion','Should schools give students opportunities to grow and care for plants? Explain what students might learn from the experience.']]],
 ['Sharing Household Tasks','household responsibilities',[
  ['personal','What household task do you regularly do, or help someone else do? Describe how you normally handle it.'],
  ['preference','When sharing a home, would you prefer fixed household responsibilities or a schedule that changes each week? Explain which arrangement you would choose.'],
  ['broader-opinion','Is dividing household work equally always the fairest approach? Explain what else people may need to consider.'],
  ['prediction','As household machines improve, do you expect people to spend much less time on chores? Explain why that might or might not happen.']]],
 ['Waiting for a Service','experiences of waiting',[
  ['personal','Where do you most often have to wait for a service, such as a haircut or an appointment? Describe what you usually do while waiting.'],
  ['past-experience','Tell me about a time a wait was longer than you expected. How did you deal with the situation?'],
  ['advice','A small shop often has a long line at lunchtime. What could the owner do to make the experience better for customers? Explain.'],
  ['broader-opinion','Should a business tell customers how long they are likely to wait, even when the estimate may change? Explain your view.']]],
 ['Keeping a Family Recipe','recipes and food traditions',[
  ['personal','Is there a dish that people in your family or community often prepare for special occasions? Describe the dish and when people usually eat it.'],
  ['broader-opinion','Why might it matter to keep a traditional recipe even when people can easily buy prepared food? Explain your reasoning.'],
  ['preference','If you were learning to make a dish, would you rather cook alongside an experienced person or follow a video? Explain your choice.'],
  ['prediction','Do you think younger people will adapt traditional dishes to fit their own lifestyles? Describe a change you could imagine.']]],
 ['An Unexpected Change of Plans','changing plans',[
  ['personal','When your plans change at the last minute, what do you usually do first? Describe how you work out what to do next.'],
  ['past-experience','Think of a time an activity was canceled or postponed. How did you spend the time instead, and how did it turn out?'],
  ['broader-opinion','Some people believe that keeping a promise means never changing an agreed plan. Do you think that expectation is reasonable? Explain.'],
  ['advice','A friend becomes very upset whenever plans change. What would you suggest to help the friend manage those situations? Give a reason for your advice.']]],
 ['Discovering Local History','learning about local history',[
  ['personal','What is an old building or familiar place in your area that people find interesting? Describe what you know about it, even if you have never visited.'],
  ['preference','To learn about a place\u2019s history, would you rather hear a local person\u2019s stories or explore a small exhibition? Explain your preference.'],
  ['prediction','How do you think digital tools might change the way people learn about their own neighborhoods\u2019 past? Give one possible example.'],
  ['broader-opinion','Should communities spend money preserving ordinary buildings from the past, even when they are not famous? Explain what could make that worthwhile.']]],
 ['Joining a Casual Game','playing games together',[
  ['personal','What kinds of games do you or people you know play when spending time together? Describe what makes one of those games enjoyable.'],
  ['advice','Imagine that someone joins a game but does not understand the rules. How could the other players help without interrupting the activity too much?'],
  ['broader-opinion','Do you think games need winners and losers to be interesting? Explain your opinion using a reason or an example.'],
  ['prediction','Do you expect people to keep playing face-to-face games as digital entertainment develops? Explain what might keep those games popular.']]],
 ['Deciding What to Pack','packing for short trips',[
  ['personal','When preparing for a short trip, how do you decide what to take? Describe something you usually make sure to pack.'],
  ['preference','Would you rather travel with one small bag or take extra things so you are prepared for more situations? Explain your choice.'],
  ['past-experience','Tell me about a time you forgot something you needed away from home. What did you do, and what did you learn?'],
  ['broader-opinion','Can traveling with fewer possessions make a trip more enjoyable? Explain why you think it can or cannot.']]],
 ['Meeting People of Different Ages','conversations across generations',[
  ['personal','Outside your immediate family, when do you have opportunities to talk with people much older or younger than you? Describe a typical conversation.'],
  ['broader-opinion','What can people gain from friendships with someone from a different generation? Explain one benefit that you think is important.'],
  ['advice','A community center wants to bring younger and older residents together. What activity would you recommend, and why could it work?'],
  ['prediction','Do you think people of different generations will find more interests in common in the future? Explain what might influence that change.']]],
 ['Handling Everyday Weather','weather and everyday activities',[
  ['personal','How does the weather affect the things you do on a normal day? Describe a change you often make when the weather is unpleasant.'],
  ['preference','For an outdoor gathering, would you rather choose a cooler day or a warmer day? Explain what would make your choice comfortable.'],
  ['advice','A local club plans most of its activities outdoors. How could it prepare for sudden changes in the weather without canceling everything? Explain a practical idea.'],
  ['broader-opinion','Should towns provide more sheltered outdoor spaces so residents can spend time outside in different weather conditions? Explain your view.']]],
 ['Passing On Things You No Longer Need','giving away unused belongings',[
  ['personal','What do you or people you know usually do with clothes or other belongings that are no longer needed? Describe how those decisions are made.'],
  ['broader-opinion','Why can it be difficult for people to give away things they no longer use? Explain a reason that makes sense to you.'],
  ['prediction','Do you think local exchanges of used goods will become more common in the coming years? Explain what could help them grow.'],
  ['advice','A student group wants to organize a day for exchanging unwanted items. What should it do to make the event useful for participants? Explain your suggestion.']]]
];
export const originalInterviews=rows.map(([theme,topic,questions],n)=>{
 const id='sp-interview-original-20261117-'+String(n+1).padStart(3,'0');
 return {id,title:'#'+(n+1),scenario:'A research interview about '+topic+'.',
  introduction:'You are taking part in a university research study about '+topic+'. Thank you for joining us. I will ask you four questions about your experiences and views.',
  hideScenario:true,contentVersion:1,taskId:'speaking.interview',status:'published',
  review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,notes:'Original English prompts; familiar topic; at most one preference question; varied functions and order. Reviewed against ETS Practice Tests 1 and 2, not calibrated.'},
  automatic:true,transitionSeconds:3,
  items:questions.map(([practiceFunction,text],i)=>({id:id+'-'+(i+1),kind:'interview',audioProfile:'interview-ets-two-tests-v1',practiceFunction,text,seconds:45}))};
});
