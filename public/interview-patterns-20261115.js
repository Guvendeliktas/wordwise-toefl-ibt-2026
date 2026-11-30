// Original questions. Four training functions, not a guaranteed ETS taxonomy/order.
// Old balanced IDs remain available for recordings, drafts, results and backups.
const rows=[
 ['Learning a Practical Skill','A researcher is studying how people learn skills outside school.',[
  ['personal','To start, what kinds of practical skills do you or your friends learn outside school or work? For example, you might learn to cook, swim, or repair things. Tell me about one.'],
  ['preference','When learning a new skill, would you rather join a class or learn at your own pace using online materials? Explain which approach suits you better and why.'],
  ['prediction','Online lessons are becoming easier to find. Do you expect people in your community to take fewer in-person classes in the future? Why or why not?'],
  ['broader-opinion','Some people believe learning a skill is worthwhile only if it is useful for a job. Others value learning simply for enjoyment. What is your view? Explain your reasoning.']
 ]],
 ['Finding a Place to Concentrate','You are taking part in a university study about places people use for studying and working.',[
  ['personal','First, where do you usually study or work when you need to concentrate? Describe the place and one feature that helps you focus.'],
  ['preference','Some people concentrate better in complete silence, while others like a little background sound. Which environment do you prefer, and why?'],
  ['broader-opinion','Some people believe that being able to concentrate is mainly a personal responsibility. Others think schools and workplaces should provide better conditions. Which view do you support, and why?'],
  ['prediction','Looking ahead, do you think students will spend more time studying in shared public spaces or in their own homes? Explain what might influence that change.']
 ]],
 ['Keeping in Touch','A researcher is interviewing people about communicating with friends and relatives who live far away.',[
  ['personal','To begin, how do you usually keep in touch with friends or relatives who live far away? For instance, do you exchange messages, call, or share photos? Describe your usual habits.'],
  ['preference','If you wanted to share important personal news, would you rather send a message or have a live conversation? Explain your preference.'],
  ['prediction','Do you think people will make more effort to meet friends in person in the coming years, even as online communication improves? Why or why not?'],
  ['broader-opinion','Some people believe frequent contact is necessary for a close friendship. Others say a friendship can remain strong even when people rarely communicate. What do you think, and why?']
 ]],
 ['Trying an Unfamiliar Activity','You have volunteered for a study about how people spend their free time.',[
  ['personal','What kinds of activities do you usually do when you have some free time? Choose one and describe when or where you do it.'],
  ['prediction','Do you expect people in your area to become more interested in trying unfamiliar leisure activities in the future? Explain what could encourage or discourage them.'],
  ['preference','When choosing a new activity, would you rather try it with a friend or join a group of people you have not met? Explain which you would prefer and why.'],
  ['broader-opinion','Some people believe adults should choose hobbies that help them improve a skill. Others think a hobby only needs to be relaxing. Which view is closer to yours? Explain.']
 ]],
 ['Making Everyday Decisions','A university researcher is studying how people choose things they buy and use.',[
  ['personal','When you are thinking of buying something you will use often, where do you usually get information? For example, do you ask people you know or read reviews? Explain what you do.'],
  ['preference','Would you rather buy a familiar product you have used before or try a new product with better reviews? Explain your choice.'],
  ['broader-opinion','Some people say that having more choices always helps customers make better decisions. Do you agree, or can having too many choices cause problems? Explain your view.'],
  ['prediction','As personalized shopping recommendations improve, do you think people will rely less on advice from friends and family? Explain your prediction.']
 ]],
 ['Working Toward a Shared Goal','You are participating in a research interview about working in small groups.',[
  ['personal','Think about group activities you do at school, at work, or in your free time. What kinds of tasks do you usually take responsibility for? Give an example.'],
  ['preference','When you work on a group task, do you prefer to choose your own role or have the group decide roles together? Explain why your preferred approach works for you.'],
  ['prediction','Do you think people will do more group projects online rather than in the same room in the future? Explain why you expect that to happen or not happen.'],
  ['broader-opinion','Some people believe that learning to cooperate is more important than learning to compete. Do you agree with this view? Explain your answer.']
 ]],
 ['Getting Around a Community','A researcher is studying everyday travel in different communities.',[
  ['personal','What form of transportation do you or your friends use most often for everyday trips? Describe a typical trip and explain why that method is common.'],
  ['broader-opinion','Some people believe reducing travel time is essential for a good quality of life. Others think a longer journey is acceptable if they enjoy where they live. What is your view?'],
  ['preference','For a short journey, would you rather walk along a pleasant route or take a bus to arrive sooner? Explain which you would choose and why.'],
  ['prediction','Do you expect more people in your community to use public transportation in the next few years? Explain what might lead to that change or prevent it.']
 ]],
 ['Learning from Advice','An education researcher is asking people about receiving advice and feedback.',[
  ['personal','When you want advice about improving something you have done, whom do you usually ask? Describe the kind of advice you get from that person.'],
  ['preference','Would you rather receive feedback immediately after finishing a task or have some time to judge your own work first? Explain your preference.'],
  ['prediction','As digital tools become better at giving feedback, do you think people will ask teachers or experienced colleagues for advice less often? Why or why not?'],
  ['broader-opinion','Some people believe honest criticism is more helpful than encouragement when someone is learning. Do you agree, or do you think encouragement matters more? Explain your view.']
 ]],
 ['Managing a Busy Week','You are taking part in a study about how people organize their everyday responsibilities.',[
  ['personal','To start, how do you usually keep track of things you need to finish during a busy week? For example, do you use a calendar, a list, or another method?'],
  ['prediction','Do you think digital planning tools will make people feel less busy in the future, or will people still feel short of time? Explain your prediction.'],
  ['preference','Do you prefer to plan your day in detail or leave room to decide what to do as the day goes on? Explain why that approach suits you.'],
  ['broader-opinion','Some people believe that using free time productively is important. Others think people should be able to spend that time without any particular goal. Which view do you agree with, and why?']
 ]],
 ['Sharing Local Spaces','A community researcher is interviewing residents about shared public places.',[
  ['personal','What kinds of public places do you or your friends usually visit near your home? Choose one, such as a park, library, or community center, and describe what you do there.'],
  ['preference','When spending time in a public place, do you prefer a quiet space where you can relax or a lively space where you can meet people? Explain your preference.'],
  ['broader-opinion','Some people believe public places help people feel that they belong to a community. Do you agree, or can people develop that feeling just as well through online groups? Explain your view.'],
  ['prediction','Do you think residents will use shared public places more often in the future? Explain how changes in everyday life might affect their use.']
 ]],
 ['Everyday Technology','You are taking part in a research study about the devices people use in daily life.',[
  ['personal','Which digital device do you use most often during a normal day? Describe two things you usually use it for.'],
  ['preference','When you need to understand a new device, do you prefer to explore it yourself or ask someone to show you how it works? Explain why.'],
  ['prediction','Do you think people will become more willing to let digital assistants organize their everyday tasks in the future? Explain your prediction.'],
  ['broader-opinion','Some people believe that convenient technology gives people more freedom. Others think it makes them too dependent on devices. What is your opinion, and why?']
 ]],
 ['Choosing What to Watch','A media researcher is interviewing people about watching films and television programs.',[
  ['personal','What kinds of films or television programs do you or your friends usually watch? Tell me what makes one kind interesting to you.'],
  ['preference','Would you rather watch something familiar that you know you enjoy or try a new program that other people recommend? Explain your preference.'],
  ['broader-opinion','Some people believe entertainment should help us learn about real life. Others think its main purpose is to help us escape everyday worries. Which view do you agree with, and why?'],
  ['prediction','Do you expect people to watch fewer long films and more short videos in the future? Explain what might influence their choice.']
 ]],
 ['Food During a Busy Day','You have joined a university research study about everyday eating habits.',[
  ['personal','During a busy day, what do you usually do for lunch? For example, do you bring food, cook something, or buy a meal nearby? Describe your routine.'],
  ['prediction','Do you think people will prepare more meals at home in the coming years? Explain what could make home cooking more or less popular.'],
  ['preference','If both options were available, would you prefer eating the same convenient lunch most days or choosing a different meal each day? Explain why.'],
  ['broader-opinion','Some people believe sharing meals is an important way to build relationships. Others think spending time together in any activity works just as well. What do you think?']
 ]],
 ['Reading in Everyday Life','An education researcher is studying what people read outside formal classes.',[
  ['personal','What do you usually read when you have time for yourself? You might read articles, stories, biographies, or something else. Describe what interests you about it.'],
  ['preference','When reading about an unfamiliar subject, would you rather start with a short overview or a detailed explanation? Explain which approach you prefer.'],
  ['prediction','Do you think listening to books will become more popular than reading them in the future? Give reasons for your prediction.'],
  ['broader-opinion','Some people believe reading is valuable mainly because it provides information. Others value the way it helps people imagine different lives. Which benefit matters more to you, and why?']
 ]],
 ['Music and Everyday Activities','You are participating in a research interview about how music fits into daily routines.',[
  ['personal','When do you or your friends usually listen to music? Describe one activity that you often combine with listening to music.'],
  ['preference','Do you prefer choosing music that matches your mood or choosing music that changes how you feel? Explain your preference.'],
  ['broader-opinion','Some people believe music connects people even when they do not share a language. Do you agree with this idea? Explain your reasoning.'],
  ['prediction','As online performances become easier to watch, do you think people will attend fewer live music events? Why or why not?']
 ]],
 ['Spending Time Outdoors','A community researcher is studying how residents spend time outside.',[
  ['personal','What outdoor activities do you or people you know usually enjoy near your home? Describe one activity and when people tend to do it.'],
  ['preference','When spending time outside, would you rather explore somewhere unfamiliar or return to a favorite place? Explain your choice.'],
  ['prediction','Do you expect outdoor activities to become a bigger part of everyday life in your area? Explain what changes might affect their popularity.'],
  ['broader-opinion','Some people believe access to outdoor space is a basic need for everyone. Others see it as a benefit that is less important than other local services. What is your view?']
 ]],
 ['Adjusting to a New Place','A university researcher is interviewing people about becoming comfortable in unfamiliar places.',[
  ['personal','When you arrive somewhere unfamiliar, what do you usually do to get to know the area? You may talk about a new neighborhood, campus, or travel destination.'],
  ['preference','Would you rather explore a new place independently or have someone who knows the area guide you? Explain which approach you prefer.'],
  ['past-experience','Tell me about a time you became more comfortable in a place that was unfamiliar at first. What helped you feel more at home?'],
  ['broader-opinion','Some people believe living somewhere new helps people understand themselves better. Do you agree, or can people learn just as much by staying in a familiar place? Explain.']
 ]],
 ['Learning Something Difficult','An education researcher is exploring how people respond to difficult learning tasks.',[
  ['past-experience','Think of a time you learned something that was difficult at first. What were you trying to learn, and what made it challenging?'],
  ['preference','When a topic is difficult, would you rather discuss it with another learner or work through it alone first? Explain your preference.'],
  ['prediction','Do you think new learning tools will make people more willing to study difficult subjects in the future? Explain why or why not.'],
  ['broader-opinion','Some people believe making mistakes is a necessary part of learning. Others think good instruction should prevent most mistakes. Which view is closer to yours, and why?']
 ]],
 ['Keeping Personal Plans','You are taking part in a study about following through on everyday plans.',[
  ['personal','What kinds of personal plans do you usually make for your free time? Describe how you decide which plans to follow through on.'],
  ['preference','Do you prefer telling other people about a plan early or keeping it to yourself until you have made progress? Explain why.'],
  ['advice','A friend often cancels personal plans because other tasks seem more urgent. What would you recommend your friend do to make time for those plans? Explain how your suggestion could help.'],
  ['broader-opinion','Some people believe keeping a promise to yourself is as important as keeping a promise to someone else. Do you agree? Explain your view.']
 ]],
 ['Making New Connections','A social researcher is studying how people meet others and develop new connections.',[
  ['personal','Where do you or your friends usually meet new people? Describe one situation in which it feels easy to start a conversation.'],
  ['advice','Someone has joined a new class but finds it difficult to get to know the other students. What is one practical thing you would recommend doing, and why?'],
  ['prediction','Do you think people will make more new friendships through shared activities or through online communities in the future? Explain your prediction.'],
  ['broader-opinion','Some people believe meeting people with different interests helps us grow. Others think strong connections depend on having a lot in common. What do you think, and why?']
 ]]
];
export const interviewPatterns=rows.map(([title,scenario,questions],n)=>{
 const id='sp-interview-patterns-'+String(n+1).padStart(3,'0');
 return {id,title,scenario,contentVersion:1,taskId:'speaking.interview',status:'published',
  review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,notes:'Four training functions: personal habits/experience, preference, prediction, broader opinion. Order varies. Not an exhaustive ETS taxonomy or calibrated exam form.'},
  automatic:true,transitionSeconds:3,
  items:questions.map(([practiceFunction,text],i)=>({id:id+'-'+(i+1),kind:'interview',audioProfile:'interview-ets-two-tests-v1',practiceFunction,text,seconds:45}))};
});
