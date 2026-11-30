const prompts = [
  [
    'What a Museum Should Repair', 'Professor Ortiz',
    'In our museum studies course, we are discussing how museums present everyday objects. A museum acquires a damaged toy that belonged to a child during a period of housing shortages. It can repair the toy for display or leave the damage visible and explain it in a label. Which approach would better serve visitors?',
    'Leila', 'I would leave the damage visible. A worn wheel or a piece of string used as a repair can tell us something about how a family kept a toy in use. A restoration might erase those details before anyone thinks to ask about them.',
    'Ben', 'I would repair enough of the toy for visitors to recognize how it worked. If people see only a broken piece of wood, they may walk past it. A photograph of its original condition could preserve the evidence without making the object hard to understand.'
  ],
  [
    'An Option for the Late Shift', 'Professor Iqbal',
    'Our public policy class is examining transportation after normal business hours. A city has enough money to extend a fixed bus route until midnight or to subsidize rides that workers book in advance. It wants to help people whose shifts end at different times and in different neighborhoods. Which program would you fund?',
    'Marco', 'I would extend the bus route. Many service workers do not know exactly when a shift will end, especially when a customer arrives just before closing. A bus that runs on a known schedule gives them a fallback without requiring them to predict their departure.',
    'Aisha', 'I would fund booked rides. The existing route runs along one main road and misses several buildings where people work at night. A worker might be able to catch the bus and still face a long walk home along streets with few lights.'
  ],
  [
    'How Much Choice in a First Project?', 'Professor Bell',
    'In this course we are studying how beginners learn a new skill. An introductory photography class can give everyone the same first assignment or let students select a subject and develop their own project. The teacher has time to give each student only one round of feedback. Which assignment design would you recommend?',
    'Nora', 'I would give everyone the same subject. When students bring pictures of the same object, they can compare decisions about light or distance directly. Feedback on someone else’s picture could help them see a possibility they missed in their own work.',
    'Felix', 'I would let students choose a subject. Someone photographing a routine at home may be able to return at a different hour and test a suggestion right away. A common assignment might require them to revisit a place they cannot easily reach.'
  ],
  [
    'Making Complaints Visible', 'Professor Evans',
    'We have been discussing how organizations respond to feedback. Imagine a university dining service considering a public list of student complaints and its responses. The list would omit student names, but some students might still prefer a private exchange. Would publishing the list make the service more accountable? Explain your view.',
    'Tariq', 'A public list would show whether the service acts on repeated problems. If several students report that the same vegetarian dish runs out by noon, a short reply to each person can sound helpful without revealing whether anything actually changed.',
    'Mei', 'I would keep individual complaints private. A student describing a particular allergy or unusual meal schedule may be recognizable even without a name. The dining service could publish recurring problems and its responses in a monthly summary once it has removed identifying details.'
  ],
  [
    'Prices During a Community Event', 'Professor Gomez',
    'In economics class, we are talking about how sellers respond to temporary changes in demand. A neighborhood market becomes extremely busy during a weekend festival. Its manager could let sellers raise their prices for the weekend or ask them to keep their usual prices. What policy would you recommend and why?',
    'Sofia', 'I would allow higher prices. A bakery might agree to bring a second delivery if extra sales cover overtime and transport. If prices stay fixed, the most popular stalls might simply sell out early and leave late visitors with few choices.',
    'Dylan', 'I would keep normal prices for basic goods. The event brings more customers, but it can also make alternatives harder to reach for people who shop there every week. A regular customer should still be able to buy bread without paying a festival premium.'
  ],
  [
    'A Label for a Restored Photograph', 'Professor Huang',
    'Our visual media class is discussing changes to historical images. A city archive wants to publish a version of an old photograph in which missing areas have been digitally reconstructed. It can show the edited image by default with a link to the original, or show both side by side. Which presentation would you choose?',
    'Inez', 'I would show both. Someone studying the windows in a building might cite a detail that the software added. Seeing the two versions together makes it easier to notice what has changed before the restored picture becomes the version everyone remembers.',
    'Caleb', 'I would show the edited image first with a clear label. On a small screen, two pictures side by side make the real details hard to see. A clearly labeled switch between versions lets readers compare the same area at a useful size.'
  ],
  [
    'Groups for a Science Workshop', 'Professor Ahmed',
    'Our education class is considering how to organize a short science workshop for teenagers. The instructor could group beginners with more experienced students or create separate groups and give each a different experiment. Everyone will use the same room and equipment. Which arrangement would give students a better chance to learn, and why?',
    'Tessa', 'I would mix experience levels. When someone explains why a measurement changed, explaining it can reveal a gap in their own understanding. A beginner might also feel more comfortable asking another student a basic question than stopping the entire class.',
    'Ibrahim', 'I would use separate groups for the experiment. In a mixed group, the confident student may adjust the equipment while the beginner only writes down numbers. With a beginner experiment, each student can take a turn handling the equipment before the workshop ends.'
  ],
  [
    'Choosing a Reusable Container', 'Professor Byrne',
    'We have been examining how small design choices affect public behavior. A campus cafeteria wants more customers to return reusable lunch containers. It can charge a refundable deposit or install return boxes beside places students already visit. The budget allows only one change this semester. Which would you try first?',
    'Evie', 'I would choose more return boxes. A student might remember the container while walking to class but forget it later in the library. A box near the classroom could turn that moment of remembering into an immediate return without adding another trip.',
    'Noah', 'I would try a deposit. People who bring containers home may never pass a campus return box with the empty container. A refundable charge gives them a reason to put it in their bag before they leave home the next morning.'
  ],
  [
    'How a Team Shares Credit', 'Professor Williams',
    'In our management course we are discussing how to recognize people who work together. A design studio plans to announce the contributors to a successful project. It can publish one team credit or list each contributor and describe their role. Which approach would you choose if you wanted to support future collaboration?',
    'Rosa', 'I would name individual roles. Research and coordination can be invisible even when the final design is excellent. A short description would help colleagues see who found the information or kept the work moving, and it could make those roles easier to recruit for next time.',
    'Hugo', 'I would use a team credit. Someone who finished their own assignment early may have spent days helping a colleague, and that support is hard to capture in a list of official roles. A single credit could make informal help feel like part of the job.'
  ],
  [
    'Measuring Success at a Repair Fair', 'Professor Park',
    'In our environmental studies class, we are planning how to evaluate a repair fair. Organizers can count how many items are fixed during the event, or follow up with visitors to see whether they kept using their items and tried repairs later. With limited volunteer time, which measure should take priority?',
    'Rina', 'I would follow up later. Fixing a lamp at a fair sounds like a success, but the owner might throw it away a week later if the problem returns. A brief survey could tell organizers which repairs actually kept possessions in use.',
    'Eli', 'I would count the repairs at the fair first. The organizers could compare how many repairs each station handles and improve next month’s setup. A later survey might get very few replies, especially from visitors who did not have a good experience.'
  ]
];

export const november23Discussions = prompts.map(([title, professor, question, firstName, firstPost, secondName, secondPost], index) => ({
  id: 'writing-discussion-original-20261123-' + String(index + 1).padStart(3, '0'),
  taskId: 'writing.discussion', contentVersion: 1, status: 'published', timerSeconds: 600,
  title, professor, question,
  posts: [{name: firstName, text: firstPost}, {name: secondName, text: secondPost}]
}));
