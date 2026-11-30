// Original practice prompts; functions guide variety, not a claimed ETS question order.
const rows=[
['Keeping Useful Objects',[
['personal','What is something you use regularly that you have owned for a long time? Describe how it fits into your daily life.'],
['preference','When an everyday item stops working, how do you decide whether to repair it or replace it? Explain your usual preference.'],
['prediction','Do you expect repair services to become more popular in the next ten years? What could influence that change?'],
['broader-opinion','How much responsibility should manufacturers have for making products that people can repair? Explain your view.']]],
['Small Celebrations',[
['personal','How do people close to you usually celebrate a small success, such as finishing a difficult task? Describe what they do.'],
['broader-opinion','Why might recognizing small achievements matter even when a larger goal has not yet been reached?'],
['preference','If friends wanted to celebrate your success, what kind of celebration would you feel most comfortable with, and why?'],
['prediction','Do you think people will share more of their personal achievements publicly in the future? Explain your prediction.']]],
['Remembering Through Photos',[
['personal','What kinds of things do you usually photograph with your phone? Describe when you tend to take those pictures.'],
['prediction','As people collect more digital photos, how do you think the way they preserve memories will change?'],
['broader-opinion','Can taking many photographs change how fully someone experiences an event? Explain your opinion.'],
['preference','When looking back on a trip, do you prefer a few carefully chosen photos or a large collection? Explain what you value about your choice.']]],
['Living With Noise',[
['personal','What sounds do you commonly hear around your home during the day? Describe one that affects your routine.'],
['preference','If you needed a quieter place to live, which would matter more to you: distance from traffic or distance from busy neighbors? Explain your choice.'],
['broader-opinion','To what extent should people adjust their own activities to avoid disturbing their neighbors?'],
['prediction','Do you expect residential neighborhoods to become quieter as technology changes? Explain what might happen.']]],
['Subscriptions and Memberships',[
['personal','What is a service you or people you know pay for regularly? Describe how it is normally used.'],
['broader-opinion','Why do you think people sometimes continue paying for services they rarely use? Give your view.'],
['prediction','Do you expect more everyday products to be offered through monthly payments in the future? Explain your reasoning.'],
['preference','For a service you use occasionally, would you rather pay each time or buy a membership? Explain when your choice makes sense.']]],
['Helping Someone With a Device',[
['personal','When someone you know has trouble using a phone or computer, what kind of help do they usually ask for? Describe an example of the problem.'],
['past-experience','Tell me about a time you showed someone how to do something unfamiliar. What did you do to make your explanation clear?'],
['prediction','Do you think everyday digital services will become easier for older adults to use? What changes do you expect?'],
['broader-opinion','Should essential public services always offer a way to get help without using an app? Explain your position.']]],
['Borrowing and Lending',[
['personal','What kinds of things do people in your family or friend group lend to one another? Describe how this usually works.'],
['preference','If you needed an item for just one weekend, would you rather borrow it from someone you know or rent it? Explain your preference.'],
['prediction','Do you think neighborhoods will develop more services for sharing tools and equipment? Why might that happen?'],
['broader-opinion','How can lending something to a friend affect trust in the friendship? Explain your view.']]],
['Unexpected Waiting',[
['personal','When you have to wait somewhere for several minutes, what do you usually do with that time? Describe your usual behavior.'],
['prediction','Will better information about waiting times make people more patient in the future? Explain your prediction.'],
['preference','Would you prefer to wait in a physical line or receive a message telling you when to return? Explain what suits you.'],
['broader-opinion','Is serving everyone in the order they arrive always a fair way to organize a service? Explain your reasoning.']]],
['Stories About a Place',[
['personal','What do people around you usually tell visitors about the area where you live? Describe one feature they often mention.'],
['broader-opinion','What can a community gain by preserving places that no longer serve their original purpose?'],
['preference','When visiting an old neighborhood, do you prefer exploring independently or listening to a local guide? Explain why.'],
['prediction','How might the way people learn about local history change over the next decade?']]],
['Sharing Household Responsibilities',[
['personal','How are everyday responsibilities usually divided in a household you know well? Describe one regular task and who handles it.'],
['preference','When sharing chores, do you prefer having a fixed responsibility or changing tasks regularly? Explain your choice.'],
['broader-opinion','What makes a division of household work fair when people have different schedules? Give your opinion.'],
['prediction','Do you think household technology will substantially reduce disagreements about chores in the future? Why or why not?']]],
['Offers With a Deadline',[
['personal','Where do you or your friends usually notice special offers or discounts? Describe how you respond when one catches your attention.'],
['prediction','Do you expect shoppers to become less influenced by limited-time offers in the future? Explain what could affect this.'],
['broader-opinion','Should businesses have a responsibility to give customers time to think before making a purchase? Explain your view.'],
['preference','If a product you wanted went on sale, would you rather buy immediately or check other options first? Explain your approach.']]],
['Personal Information',[
['personal','What personal information do people you know commonly choose to share online? Describe their usual habits without revealing private details.'],
['broader-opinion','How much control should people have over photographs of themselves posted by someone else? Explain your position.'],
['preference','When joining an online service, would you prefer personalized suggestions or fewer requests for your personal information? Explain your choice.'],
['prediction','Do you expect young people to become more careful about their digital privacy as they get older? Explain your reasoning.']]],
['Giving Time to Others',[
['personal','What kinds of unpaid help do people in your community commonly give? Describe one activity and who benefits.'],
['advice','A friend wants to volunteer but only has a small amount of free time. How would you suggest they find a useful role?'],
['broader-opinion','What makes a volunteer activity valuable to the person receiving help? Explain what matters most in your view.'],
['prediction','Do you think more volunteering will take place remotely in the future? Explain which kinds of help might change.']]],
['Checking Understanding',[
['personal','When you receive instructions that are not completely clear, what do you usually do? Describe how you check what is expected.'],
['preference','For a complicated task, would you rather receive a demonstration or written instructions you can consult later? Explain your preference.'],
['prediction','As automated assistants become more common, will people find it easier to ask for clarification? Explain your prediction.'],
['broader-opinion','Why might someone hesitate to ask a question even when asking would prevent a mistake? Give your opinion.']]],
['Weather and Everyday Life',[
['personal','How does the weather usually affect what you carry with you when you leave home? Describe a typical example.'],
['past-experience','Describe a time when the weather changed the way you completed an everyday task. How did you adapt?'],
['broader-opinion','How much responsibility should cities have for helping residents stay comfortable during extreme weather?'],
['prediction','Do you think weather information will play a larger role in how people organize their day in the future? Explain why.']]],
['Welcoming a Guest',[
['personal','What do people in your family or community usually do to make a visitor feel welcome? Describe one common practice.'],
['broader-opinion','What makes someone a considerate guest when visiting a household with different customs? Explain your view.'],
['prediction','Do you expect traditions of hosting visitors at home to change as lifestyles become busier? Describe the change you anticipate.'],
['preference','When hosting a visitor, do you prefer preparing a detailed schedule or letting the guest decide what to do? Explain your choice.']]],
['Small Problems in Public',[
['personal','When people notice a small problem in a shared place, such as a broken light, how do they usually respond where you live?'],
['advice','A student notices a recurring problem in a campus building but does not know who can fix it. What practical first step would you suggest?'],
['prediction','Do you think residents will become more willing to report local problems through digital services? Explain what would encourage them.'],
['broader-opinion','Why might seeing a quick response to one small complaint change how people feel about their community?']]],
['Secondhand Possessions',[
['personal','What kinds of used items do people you know commonly buy or pass on to others? Describe how they find a new owner.'],
['prediction','Do you expect buying secondhand goods to become more socially accepted in the future? Explain your prediction.'],
['preference','For an item you plan to use for several years, would you prefer a higher-quality used version or a basic new one? Explain your choice.'],
['broader-opinion','What could encourage people to value an object for its usefulness rather than for being new? Give your opinion.']]],
['Everyday Instructions and Signs',[
['personal','What signs or notices do you regularly rely on in places you visit? Describe one that helps you know what to do.'],
['preference','When finding a room in a large building, would you rather follow a map or a series of signs? Explain your preference.'],
['broader-opinion','Who should be considered when designing information for a public place? Explain why their needs matter.'],
['prediction','Do you think printed signs will remain important as more information becomes available on phones? Explain what you expect.']]],
['Finishing What You Start',[
['personal','What kinds of activities do you tend to leave unfinished? Describe what usually causes you to stop.'],
['broader-opinion','Can deciding to stop an activity sometimes show good judgment? Explain your view with a reason.'],
['preference','When a personal project becomes difficult, do you prefer taking a break or working through the problem immediately? Explain what works for you.'],
['prediction','Do you expect digital progress reminders to help people finish more personal projects in the future? Explain their likely effect.']]]
];
export const freshInterviews=rows.map(([theme,questions],n)=>{
 const id='sp-interview-fresh-20261116-'+String(n+1).padStart(3,'0');
 return {id,title:'#'+(n+1),scenario:'Interview about '+theme.toLowerCase()+'.',
 introduction:'You are taking part in a university research study about '+theme.toLowerCase()+'. A researcher will interview you about your experiences and opinions on this topic.',
 hideScenario:true,contentVersion:1,taskId:'speaking.interview',status:'published',
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,notes:'Original practice. '+theme+'. Four distinct functions; at most one personal preference. No claimed official taxonomy.'},
 automatic:true,transitionSeconds:3,
 items:questions.map(([practiceFunction,text],i)=>({id:id+'-'+(i+1),kind:'interview',audioProfile:'interview-ets-two-tests-v1',practiceFunction,text,seconds:45}))};
});
