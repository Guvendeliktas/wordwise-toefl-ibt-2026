// Independently authored continuation. No official question text is reproduced.
const rows=[
 ['weekend markets',[
 ['personal','What kinds of markets or small outdoor shops do people visit in your area? Describe what someone might find there.'],
 ['preference','For fresh food, would you rather visit a local market or a large supermarket? Explain what matters most in your choice.'],
 ['broader-opinion','Can a market be valuable to a neighborhood even if its prices are not the lowest? Explain your view.'],
 ['prediction','How do you think local markets might change as more people order groceries online? Give a possible example.']]],
 ['learning to swim',[
 ['personal','Where do people near you usually go swimming? Describe a place you know, or explain why swimming is not common there.'],
 ['advice','Imagine an adult friend wants to learn to swim but feels nervous. What would you suggest as a helpful first step?'],
 ['broader-opinion','Should schools make sure that every child has a chance to learn basic swimming skills? Explain why you think so or not.'],
 ['prediction','Do you expect public swimming facilities to become more important in your community? Explain what could affect their use.']]],
 ['sharing good news',[
 ['personal','When something good happens in your life, whom do you usually tell first? Explain what makes that person a good listener.'],
 ['past-experience','Think about good news someone recently shared with you. How did you respond, and what made the moment memorable?'],
 ['broader-opinion','Do you think sharing personal successes can encourage other people? Explain when it might have that effect.'],
 ['preference','Would you rather share important news with a small group in person or tell everyone individually? Explain your preference.']]],
 ['finding lost belongings',[
 ['personal','What do you usually do when you cannot find something you need, such as your keys? Describe how you search for it.'],
 ['advice','A friend often leaves things behind in public places. What habit could help the friend avoid that problem? Explain.'],
 ['prediction','How might technology change the way people keep track of their belongings? Describe one likely benefit or difficulty.'],
 ['broader-opinion','Should public places have a clear system for returning lost property, even if running it takes staff time? Explain your view.']]],
 ['watching a live performance',[
 ['personal','What kinds of live performances are available near you? Describe one you have seen, or one you would be interested in attending.'],
 ['preference','Would you rather watch a performance in a small room or a large outdoor venue? Explain what you would enjoy about that setting.'],
 ['broader-opinion','Can seeing local performers be valuable even when they are not highly experienced? Give a reason for your opinion.'],
 ['prediction','Do you think online broadcasts will make more people interested in attending performances in person? Explain your prediction.']]],
 ['making use of a small room',[
 ['personal','Describe a small room or space that you use regularly. How do you arrange the things you need there?'],
 ['broader-opinion','Do you think a well-organized small home can be as comfortable as a much larger one? Explain what makes a difference.'],
 ['advice','A student is moving into a room with very little storage space. What would you suggest the student consider before buying furniture?'],
 ['prediction','How might the design of household furniture change if more people live in smaller homes? Give one possible example.']]],
 ['taking care of a pet',[
 ['personal','What pets do people you know keep, if any? Describe a responsibility involved in looking after one, or explain why someone might not want a pet.'],
 ['preference','If you were learning how to care for an unfamiliar animal, would you rather consult a written guide or speak to an experienced owner? Explain.'],
 ['advice','Someone wants a pet but spends most of the day away from home. What should that person think about before deciding?'],
 ['broader-opinion','Can caring for an animal help a young person develop responsibility? Explain why you think it can or cannot.']]],
 ['organizing a shared outing',[
 ['personal','When friends or relatives plan an outing together, who usually organizes it? Describe how the group agrees on what to do.'],
 ['past-experience','Tell me about a group outing that went well. What did someone do beforehand that helped make it successful?'],
 ['preference','For a day out with friends, would you rather book activities in advance or decide after arriving? Explain what works for you.'],
 ['broader-opinion','Should the person organizing a group activity always try to satisfy everyone? Explain what would be a reasonable expectation.']]],
 ['using a public library',[
 ['personal','Apart from borrowing books, what might people use a public library for? Describe a service you have used or would find helpful.'],
 ['prediction','How do you expect libraries to change as people can access more information at home? Explain one role they might develop.'],
 ['broader-opinion','Should a public library remain free to use even when its running costs increase? Give a reason for your view.'],
 ['advice','A library wants to attract adults who have not visited for years. What could it offer to make them interested? Explain your suggestion.']]],
 ['getting help with a difficult task',[
 ['personal','When you get stuck on an everyday task, how do you decide whom to ask for help? Describe a situation that illustrates your approach.'],
 ['preference','Would you rather have someone demonstrate a solution or give you hints so you can finish the task yourself? Explain your preference.'],
 ['broader-opinion','Why might capable people sometimes hesitate to ask for assistance? Explain a reason you find understandable.'],
 ['advice','A classmate keeps struggling alone because asking for help feels embarrassing. What would you say to encourage a different approach?']]],
 ['walking for enjoyment',[
 ['personal','Is there a route near your home that people enjoy walking along? Describe what makes it pleasant, or what would need to improve.'],
 ['broader-opinion','Should town planners consider enjoyable walking routes as well as the fastest ways to get somewhere? Explain your opinion.'],
 ['preference','When walking for pleasure, would you rather follow a familiar route or explore a new one? Explain your choice.'],
 ['prediction','Do you think people will make more time for recreational walking in the future? Explain what could encourage them.']]],
 ['checking information before sharing it',[
 ['personal','When you see a surprising piece of news online, what do you usually do before telling someone else? Describe your usual approach.'],
 ['advice','A friend has shared a message that may contain incorrect information. How could you raise the concern without causing an argument?'],
 ['prediction','Do you expect it to become easier for ordinary people to check information online? Explain what might help or make it harder.'],
 ['broader-opinion','Should someone correct information they shared publicly after discovering it was wrong? Explain why that action may matter.']]],
 ['spending a day without a phone',[
 ['personal','Which daily activity would be most difficult for you without your phone? Describe how you normally use the phone for it.'],
 ['past-experience','Tell me about a time you could not use a device you normally rely on. How did you manage the situation?'],
 ['broader-opinion','Do you think schools should occasionally encourage students to complete activities without digital devices? Explain what students could gain.'],
 ['preference','For a relaxing afternoon, would you rather leave your phone at home or carry it with notifications turned off? Explain your choice.']]],
 ['choosing clothes for everyday use',[
 ['personal','When choosing clothes for a normal day, what do you usually think about? Describe something that influences your decision.'],
 ['preference','Would you rather own a few clothes you wear frequently or have a wider selection for different occasions? Explain your preference.'],
 ['broader-opinion','Can schools or workplaces expect people to dress neatly without requiring a strict uniform? Explain your view.'],
 ['prediction','How might the way people buy clothes change if repairing and altering them becomes easier? Describe a possible effect.']]],
 ['learning through mistakes',[
 ['personal','When a small everyday task does not go as planned, how do you usually work out what went wrong? Describe your approach.'],
 ['past-experience','Tell me about a mistake that helped you learn a useful lesson. What did you do differently afterward?'],
 ['advice','A friend gives up on a new activity after making a few mistakes. What would you suggest, and why might it help?'],
 ['broader-opinion','Should teachers sometimes let students try an approach that may fail before offering guidance? Explain when that could be useful.']]]
];
export const tomorrowInterviews=rows.map(([topic,questions],i)=>{
 const n=i+16,id='sp-interview-original-20261118-'+String(n).padStart(3,'0');
 return {id,title:'#'+n,scenario:'A research interview about '+topic+'.',introduction:'You have joined a university research study about '+topic+'. Thank you for taking part. I will ask you four questions about your experiences and opinions.',hideScenario:true,contentVersion:1,taskId:'speaking.interview',status:'published',automatic:true,transitionSeconds:3,
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,notes:'Original familiar-topic continuation, at most one preference; no fixed function sequence or ETS calibration.'},
 items:questions.map(([practiceFunction,text],j)=>({id:id+'-'+(j+1),kind:'interview',audioProfile:'interview-ets-two-tests-v1',practiceFunction,text,seconds:45}))};
});
