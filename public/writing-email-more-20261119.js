const rows=[
  [
    "A Delivery at the Wrong Door",
    "A package for your apartment was marked as delivered yesterday, but the delivery photo shows a different front door. The package contains a birthday gift you need this weekend. You are contacting the delivery company because you have already checked the entrance to your building.",
    "Delivery company support",
    "Package delivered to the wrong address",
    "Describe what the delivery photo shows.",
    "Explain why the timing matters.",
    "Ask the company to locate the package."
  ],
  [
    "Joining Rehearsal Late",
    "You play in a small music group that rehearses on Tuesday evenings. Next Tuesday, your evening class finishes just after rehearsal begins. The group plans to practice a new piece that night, and you want to make sure you are prepared when you arrive.",
    "Your music group leader",
    "Tuesday rehearsal",
    "Explain why you will arrive late.",
    "Ask which sections to practice beforehand.",
    "Suggest how the group could start without you."
  ],
  [
    "An Incorrect Name on a Pass",
    "You bought an annual pass for a local museum as a gift for your dad. When the confirmation arrived, you saw that the pass was issued in your own name. Your dad plans to visit the museum on Saturday and will need to show identification.",
    "Museum membership office",
    "Name correction on a gift pass",
    "Explain how the name mix-up happened.",
    "Clarify who will use the pass and when.",
    "Ask what information the office needs to correct it."
  ],
  [
    "Notes From a Missed Class",
    "You missed a class while attending an appointment. The instructor introduced a group assignment that day, and the instructions posted online do not explain how teams choose a topic. A classmate was there, and you would like their help before your group meets tomorrow.",
    "Your classmate Casey",
    "A question about the group assignment",
    "Explain what you missed and what remains unclear.",
    "Ask Casey to share the relevant notes.",
    "Offer to return the favor in a specific way."
  ],
  [
    "A Bag That Does Not Fit",
    "You ordered a bag from a local shop to carry your laptop to work. The bag arrived on Monday, and it is too small even though your laptop matches the size listed online. You would prefer to exchange it in person to check the fit.",
    "The shop’s customer service team",
    "Exchanging a laptop bag",
    "Describe the difference between the listing and the fit.",
    "Explain why you prefer an in-person exchange.",
    "Ask how to arrange the exchange."
  ],
  [
    "Planning a Picnic in the Rain",
    "You and your friend Noor invited several people to a picnic on Sunday. The weather forecast now shows rain, and some guests will travel from outside town. You have an indoor place in mind and want to agree on a plan before anyone leaves home.",
    "Noor, your co-organizer",
    "A backup plan for Sunday",
    "Explain why you want to decide early.",
    "Suggest an indoor location and explain its advantages.",
    "Propose how to update the guests."
  ],
  [
    "A Workshop for New Staff",
    "You recently attended a short workshop on handling difficult customer calls. It included a practice activity that helped you stay calm during a call at work. Several new employees on your team will start answering calls soon, and you want your supervisor to consider offering them the workshop.",
    "Your supervisor",
    "Workshop idea for new staff",
    "Describe the part of the workshop that helped you.",
    "Explain how new staff could benefit from it.",
    "Suggest when or how to offer the workshop."
  ],
  [
    "A Ride From the Station",
    "Your cousin offered to pick you up at the train station on Friday. The train company just announced that your usual service will end at a station across town that evening. You can take a bus from there if changing the pickup would be inconvenient.",
    "Your cousin Avery",
    "Friday train change",
    "Explain the change and give your new arrival details.",
    "Ask whether a pickup is still possible.",
    "Explain your backup plan."
  ],
  [
    "A Recipe for the Newsletter",
    "You write a short neighborhood newsletter. At a recent get-together, your neighbor Sam brought a dish that several people asked about. You would like to share the recipe in the next issue, which will be sent to the mailing list at the end of the week.",
    "Your neighbor Sam",
    "Recipe for the neighborhood newsletter",
    "Tell Sam why you chose the recipe.",
    "Ask permission to publish it.",
    "Request the details you need before the deadline."
  ],
  [
    "Two Charges for One Appointment",
    "You paid online for a haircut at a salon. When you arrived, the receptionist said the booking showed no payment, so you paid again at the counter. Both charges now appear on your bank statement, and you have receipts for the online and in-person payments.",
    "Salon manager",
    "Duplicate payment for a haircut",
    "Explain why you made two payments.",
    "Tell the manager what proof you can provide.",
    "Ask for a refund and when to expect it."
  ]
];

export const additionalEmailTasks=rows.map(([title,scenario,recipient,subject,...requirements],i)=>({
 id:'writing-email-original-20261119-'+String(i+11).padStart(3,'0'),
 title,scenario,recipient,subject,requirements,
 taskId:'writing.email',contentVersion:1,status:'published',timerSeconds:420,blindChoice:true,
 review:{reviewedAt:'2026-11-19',formatChecked:true,originalityChecked:true,method:'Kısa senaryo ve üç iletişim isteği.'},
}));
