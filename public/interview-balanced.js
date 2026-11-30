// Independently authored practice, not recalled exam questions or ETS-calibrated forms.
const rows = [
 ['Learning a Practical Skill', 'A researcher is studying how adults learn practical skills outside formal classes.', [
  'Thanks for joining this study. What practical skill have you learned recently, or would you like to learn? What attracted you to it?',
  'When you begin learning something unfamiliar, what helps you keep going after the first few difficulties? Explain with an example.',
  'Some people prefer a teacher who corrects mistakes immediately, while others want time to experiment first. Which approach would help you more, and why?',
  'Do you think community centers should offer free beginner classes even if participants might not continue? Explain your view.'
 ]],
 ['Finding a Place to Concentrate', 'A university researcher is interviewing people about the spaces they use for demanding work.', [
  'To begin, where do you usually go when you need to concentrate on a difficult task? Describe what makes that place suitable.',
  'Suppose your usual workspace became unavailable for a week. How would you choose an alternative, and what would you change about your routine?',
  'Some people work better with other people nearby, even without talking to them. Why might that help some people but distract others?',
  'A university can create either more silent individual rooms or more shared work areas. Which should receive priority? Support your recommendation.'
 ]],
 ['Keeping in Touch', 'You are participating in a study of communication between people who live far apart.', [
  'How do you usually stay in contact with someone you cannot see regularly? Tell me why that method works for you.',
  'Think of a conversation that was easier to have in person than through messages. What made the difference? You may describe a typical situation.',
  'People sometimes feel pressure to reply to messages immediately. Do you think quick replies are necessary for maintaining close relationships? Why or why not?',
  'Looking ahead, do you expect online communication to replace more face-to-face meetings, or will people make a greater effort to meet? Explain your prediction.'
 ]],
 ['Trying an Unfamiliar Activity', 'A leisure researcher is asking participants how they choose activities in their free time.', [
  'What activity do you enjoy when you want a break from your usual responsibilities? Describe how you got interested in it.',
  'Imagine a friend invited you to an activity you knew almost nothing about. What would make you willing or unwilling to try it?',
  'Is it better to become very good at one leisure activity or to keep trying different ones? Explain which would suit you better.',
  'Should universities reserve some sports sessions for beginners, even if experienced players would have fewer available sessions? Give reasons for your view.'
 ]],
 ['Making Everyday Decisions', 'You have joined a research interview about the choices people make in everyday life.', [
  'When you have to buy something you will use often, what information do you usually look for first? Explain why.',
  'Tell me about a decision that became easier after you spoke with someone else. What did that person help you notice?',
  'Having many options can be helpful, but it can also make a decision harder. In what situations would you prefer fewer choices?',
  'Some schools teach students a formal process for comparing choices and risks. Would this be a useful required course? Explain your position.'
 ]],
 ['Working Toward a Shared Goal', 'A researcher is exploring how people coordinate tasks in small groups.', [
  'Think about a group task you have taken part in, at school, at work, or elsewhere. What was your responsibility?',
  'If two members of a group wanted to solve a problem in different ways, how would you help the group move forward?',
  'Some groups divide every task at the beginning, while others adjust responsibilities as they work. What are the advantages of the approach you prefer?',
  'Should a group project receive one shared grade or separate grades for each member? Explain how your choice could affect the way people work together.'
 ]],
 ['Getting Around a Community', 'A local research team is collecting opinions about everyday travel and access to services.', [
  'What is a journey you make regularly, and how do you usually travel? Describe one advantage of your choice.',
  'If that form of transport stopped being available, what alternative would you use? Explain what would be most difficult about the change.',
  'Some people choose where to live mainly to reduce travel time. How important should that factor be compared with the quality of the home itself?',
  'A town has funding for either cheaper bus tickets or more frequent buses. Which improvement would help residents more? Explain your reasoning.'
 ]],
 ['Learning from Advice', 'An education researcher is interviewing people about feedback and personal improvement.', [
  'When you want to improve something you have done, whose feedback do you usually ask for? What makes that person helpful?',
  'Describe a suggestion you used to change the way you did something. What did you do differently afterward?',
  'Can too much detailed feedback make learning harder? Explain when detailed comments are useful and when they might become a problem.',
  'Do you think students should evaluate their own work before seeing a teacher\'s comments? Give reasons for your opinion.'
 ]],
 ['Managing a Busy Week', 'You are taking part in an interview about how people manage time when several responsibilities compete.', [
  'When you have several things to finish in one week, how do you decide what to do first?',
  'Suppose an unexpected appointment interrupted a carefully planned day. How would you decide what to postpone and what to keep?',
  'Some people set strict daily goals, while others leave room to change their plans. Which approach works better for you? Explain with a specific example.',
  'Should employers judge work mainly by completed results rather than hours spent at a desk? Explain one benefit and one possible difficulty of your position.'
 ]],
 ['Sharing Local Spaces', 'A community researcher is asking residents how shared public places can serve different needs.', [
  'Tell me about a public place you use or would like to use more often. What would you usually do there?',
  'What is one change that would make that place more welcoming to people who do not currently use it? Explain how the change would help.',
  'Some public spaces are designed mainly for quiet relaxation, while others host organized events. Can these uses fit together successfully? Explain your view.',
  'If residents disagree about how a public space should be used, should the final decision come from a public vote or from professional planners? Support your answer.'
 ]]
];
export const interviewBalanced = rows.map(([title,scenario,questions],n)=>{
 const id='sp-interview-balanced-'+String(n+1).padStart(3,'0');
 return {id,title,scenario,contentVersion:1,taskId:'speaking.interview',status:'published',review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,notes:'Open responses: no answer key or distractors. Editorial format and topic progression reviewed; not ETS calibrated.'},automatic:true,transitionSeconds:3,
  items:questions.map((text,i)=>({id:id+'-'+(i+1),kind:'interview',text,seconds:45}))};
});
