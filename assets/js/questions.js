/* Source-only activity registry: Unit Two — Lesson 2 */
window.SOURCE_METADATA = {
  unit: "UNIT TWO",
  lesson: "LESSON 2",
  totalActivities: 9,
  totalComponents: 66,
  gradedComponents: 66,
  totalMarks: 100.00
};

window.SOURCE_ACTIVITIES = [
  {
    id: "u2l2-match-law-terms",
    sourcePage: 1,
    type: "matching",
    sourceExerciseLabel: "",
    instruction: "Match the words and phrases in List A with the words in List B.",
    leftHeading: "List A",
    rightHeading: "List B",
    left: [
      { id: "a1", number: 1, text: "put someone in prison", answer: "C", maxMarks: 1.80 },
      { id: "a2", number: 2, text: "get information about a crime", answer: "E", maxMarks: 1.80 },
      { id: "a3", number: 3, text: "rules that everybody in the country must follow", answer: "B", maxMarks: 1.80 },
      { id: "a4", number: 4, text: "a person who steals money from your pocket", answer: "D", maxMarks: 1.80 },
      { id: "a5", number: 5, text: "a person who saw or heard something at the time of a crime", answer: "A", maxMarks: 1.80 }
    ],
    right: [
      { id: "A", label: "A", text: "witness" },
      { id: "B", label: "B", text: "laws" },
      { id: "C", label: "C", text: "arrest" },
      { id: "D", label: "D", text: "pickpocket" },
      { id: "E", label: "E", text: "investigate" }
    ]
  },
  {
    id: "u2l2-word-box-police",
    sourcePage: 2,
    type: "wordbox-fill",
    sourceExerciseLabel: "",
    instruction: "Complete the following sentences with the words or phrases in the box.",
    wordBank: ["prevent", "radar speed guns", "evidence", "pickpockets", "direct traffic", "interview"],
    items: [
      { id: "wb1", number: 1, before: "Police officers can also ", after: " so that drivers stay safe.", answer: "direct traffic", maxMarks: 1.80 },
      { id: "wb2", number: 2, before: "Police officers use ", after: " to make sure people are not driving too fast.", answer: "radar speed guns", maxMarks: 1.80 },
      { id: "wb3", number: 3, before: "At a crime scene, they try to find ", after: ", like fingerprints and footprints.", answer: "evidence", maxMarks: 1.80 },
      { id: "wb4", number: 4, before: "They also ", after: " witnesses who might have some important information related to the crime.", answer: "interview", maxMarks: 1.80 },
      { id: "wb5", number: 5, before: "Police officers not only solve crimes but also ", after: " them.", answer: "prevent", maxMarks: 1.80 },
      { id: "wb6", number: 6, before: "For example, they watch crowded places where ", after: " might act.", answer: "pickpockets", maxMarks: 1.80 }
    ]
  },
  {
    id: "u2l2-reading-questions",
    sourcePage: 3,
    type: "short-answer",
    sourceExerciseLabel: "تمرين C — كتاب النشاط صفحة 30",
    instruction: "Read the texts again and answer the following questions.",
    arabicInstruction: "اقرأ النصوص مرة ثانية وأجب الأسئلة التالية.",
    items: [
      { id: "rq1", number: 1, question: "Where do police officers go when a crime has been committed?", arabic: "أين يذهب رجال الشرطة عند ارتكاب جريمة ما؟", answer: "They go to visit the crime scene.", maxMarks: 1.80 },
      { id: "rq2", number: 2, question: "Who helps police officers identify fingerprints?", arabic: "من يساعد رجال الشرطة في التعرف على بصمات الأصابع؟", answer: "Fingerprint experts.", maxMarks: 1.80 },
      { id: "rq3", number: 3, question: "Where do pickpockets often commit crimes?", arabic: "أين يرتكب النشالون جرائمهم في أغلب الأحيان؟", answer: "Crowded areas.", maxMarks: 1.80 },
      { id: "rq4", number: 4, question: "How can witnesses help the police?", arabic: "كيف يمكن للشهود مساعدة الشرطة؟", answer: "By telling them what a criminal looks like or what time a crime was committed.", maxMarks: 1.80 },
      { id: "rq5", number: 5, question: "What should you do if you are lost and need help?", arabic: "ماذا يجب عليك أن تفعل إذا ضللت طريقك وتحتاج إلى المساعدة؟", answer: "You ask a police officer for directions.", maxMarks: 1.80 }
    ]
  },
  {
    id: "u2l2-appropriate-verb",
    sourcePage: 3,
    type: "fill",
    sourceExerciseLabel: "تمرين B — كتاب النشاط صفحة 46",
    instruction: "Complete the sentences with an appropriate verb.",
    arabicInstruction: "أكمل الجمل بفعل مناسب.",
    items: [
      { id: "vb1", number: 1, before: "Drivers must ", after: " the speed limit.", arabicBefore: "على السائقين ", arabicAfter: " بحدود السرعة.", answer: "obey", maxMarks: 1.35 },
      { id: "vb2", number: 2, before: "You mustn’t ", after: " without your seat belt on.", arabicBefore: "لا يجوز ", arabicAfter: " بدون حزام الأمان.", answer: "drive", maxMarks: 1.35 },
      { id: "vb3", number: 3, before: "Your car mustn’t ", after: " broken lights.", arabicBefore: "يجب ألا ", arabicAfter: " أضواء سيارتك معطلة.", answer: "have", maxMarks: 1.35 },
      { id: "vb4", number: 4, before: "You can take the bus, so you don’t have to ", after: " your car.", arabicBefore: "يمكنك ركوب الحافلة، فلا داعي لـ", arabicAfter: " سيارتك.", answer: "take", maxMarks: 1.35 },
      { id: "vb5", number: 5, before: "When you ride a motorcycle, you must ", after: " a helmet.", arabicBefore: "عند قيادة دراجة نارية، يجب ", arabicAfter: " خوذة.", answer: "wear", maxMarks: 1.35 },
      { id: "vb6", number: 6, before: "You must ", after: " a fine when you get a ticket.", arabicBefore: "يجب عليك ", arabicAfter: " غرامة عند الحصول على مخالفة.", answer: "pay", maxMarks: 1.35 },
      { id: "vb7", number: 7, before: "You must slow down at a roundabout, but you don’t have to ", after: ".", arabicBefore: "يجب عليك تخفيف السرعة عند الدوار، ولكن ليس عليك ", arabicAfter: ".", answer: "stop", maxMarks: 1.35 },
      { id: "vb8", number: 8, before: "You must ", after: " people cross the street at a pedestrian crossing.", arabicBefore: "يجب عليك ", arabicAfter: " للناس بعبور الشارع عند معبر المشاة.", answer: "let", maxMarks: 1.35 },
      { id: "vb9", number: 9, before: "If you ", after: " a crime, the police will arrest you.", arabicBefore: "إذا ", arabicAfter: " جريمة، ستعتقلك الشرطة.", answer: "commit", maxMarks: 1.35 }
    ]
  },
  {
    id: "u2l2-ministry-reading",
    sourcePage: 5,
    type: "mixed",
    sourceExerciseLabel: "وزاريات",
    instruction: "", 
    items: [
      { id: "mz1", kind: "fill", number: 1, before: "People have to follow the law so that ", after: ".", question: "Why do people have to follow the law?", arabicQuestion: "لم يجب على الناس اتباع القانون؟", arabicBefore: "يجب على الناس اتباع القانون حتى ", arabicAfter: ".", answer: "we can all live together safely", maxMarks: 1.35 },
      { id: "mz2", kind: "choice", number: 1, prompt: "People have to follow the law so that we can all live together safely.", options: ["True", "False"], answer: "True", maxMarks: 1.35 },
      { id: "mz3", kind: "short-answer", number: 2, question: "Do the police officers have a lot of different duties?", arabicQuestion: "هل لضباط الشرطة الكثير من الواجبات المختلفة؟", answer: "Yes, they do.", maxMarks: 1.35 },
      { id: "mz4", kind: "accepted-answer", number: 3, question: "One of the duties of a police officer is to …", arabicQuestion: "واحدة من واجبات ضابط الشرطة …", answers: [
        "Direct traffic to make sure that drivers can use the roads easily.",
        "Check that drivers and passengers are wearing their seat belts.",
        "Use radar speed gun to identify people who are driving too fast.",
        "Investigate crimes.",
        "Look for evidence.",
        "Prevent and solve crimes."
      ], maxMarks: 2.25 },
      { id: "mz5", kind: "fill", number: 4, before: "Footprints and fingerprints can be used by police officers to ", after: ".", question: "", arabicBefore: "يستطيع ضباط الشرطة استخدام آثار الأقدام وبصمات الأصابع لـ", arabicAfter: ".", answer: "identify and arrest the criminal", maxMarks: 1.35 },
      { id: "mz6", kind: "short-answer", number: 5, question: "Why do some officers direct traffic?", arabicQuestion: "لم ينظم بعض ضباط الشرطة حركة المرور؟", answer: "to make sure that drivers can use the roads easily and without having any accidents.", maxMarks: 1.35 },
      { id: "mz7", kind: "choice", number: 6, prompt: "Speeding is one of the leading causes of death on the road.", arabicPrompt: "القيادة بسرعة هي واحدة من الأسباب الرئيسية للوفاة على الطريق.", options: ["True", "False"], answer: "True", maxMarks: 1.35 },
      { id: "mz8", kind: "fill", number: 6, before: "Drivers mustn’t speed because speeding is ", after: ".", arabicBefore: "لا يجب على السائقين الإسراع لأنه ", arabicAfter: ".", answer: "one of the leading causes of death on the road", maxMarks: 1.35 }
    ]
  },
  {
    id: "u2l2-modals-choice",
    sourcePage: 7,
    type: "choice",
    sourceExerciseLabel: "تمرين F — كتاب النشاط صفحة 31",
    instruction: "Use must, mustn’t, have to, don’t have to, need to and needn’t to complete the sentences.",
    arabicInstruction: "استخدم must, mustn’t, have to, don’t have to, need to و needn’t لتكمل الجمل.",
    items: [
      { id: "mc1", number: 1, before: "When you get in a car, you ", after: " put on your seat belt.", options: ["must", "don’t need to"], answer: "must", maxMarks: 1.35 },
      { id: "mc2", number: 2, before: "There’s petrol in the car, so you ", after: " go to the petrol station.", options: ["don’t have to", "need to"], answer: "don’t have to", maxMarks: 1.35 },
      { id: "mc3", number: 3, before: "You’re driving too fast! You ", after: " slow down.", options: ["needn’t", "need to"], answer: "need to", maxMarks: 1.35 },
      { id: "mc4", number: 4, before: "Please put out your cigarette. You ", after: " smoke in the police station.", options: ["have to", "mustn’t"], answer: "mustn’t", maxMarks: 1.35 },
      { id: "mc5", number: 5, before: "You ", after: " pick me up in the car – I’ll get the bus.", options: ["mustn’t", "needn’t"], answer: "needn’t", maxMarks: 1.35 },
      { id: "mc6", number: 6, before: "Police officers ", after: " prevent crimes.", options: ["must", "don’t need to"], answer: "must", maxMarks: 1.35 },
      { id: "mc7", number: 7, before: "I ", after: " be back later than 8 o’clock tonight or my parents will be angry.", options: ["mustn’t", "must"], answer: "mustn’t", maxMarks: 1.35 },
      { id: "mc8", number: 8, before: "Drivers ", after: " go over the speed limit at any point.", options: ["needn’t", "mustn’t"], answer: "mustn’t", maxMarks: 1.35 },
      { id: "mc9", number: 9, before: "Detectives in many countries ", after: " wear a uniform, but traffic officers usually do.", options: ["must", "needn’t"], answer: "needn’t", maxMarks: 1.35 },
      { id: "mc10", number: 10, before: "If you see an accident, you ", after: " go to the police station and give a statement as a witness.", options: ["must", "don’t need to"], answer: "must", maxMarks: 1.35 }
    ]
  },
  {
    id: "u2l2-match-beginnings",
    sourcePage: 8,
    type: "matching",
    sourceExerciseLabel: "تمرين D — كتاب النشاط صفحة 49",
    instruction: "Match the beginnings and endings of the sentences.",
    arabicInstruction: "طابق بدايات ونهايات الجمل.",
    leftHeading: "Beginnings",
    rightHeading: "Endings",
    left: [
      { id: "b1", number: 1, text: "I must get up early tomorrow", answer: "c", maxMarks: 1.35 },
      { id: "b2", number: 2, text: "You needn’t take so much baggage", answer: "a", maxMarks: 1.35 },
      { id: "b3", number: 3, text: "We mustn’t forget", answer: "f", maxMarks: 1.35 },
      { id: "b4", number: 4, text: "You need to get a special licence", answer: "b", maxMarks: 1.35 },
      { id: "b5", number: 5, text: "She has to", answer: "d", maxMarks: 1.35 },
      { id: "b6", number: 6, text: "I don’t have to", answer: "e", maxMarks: 1.35 }
    ],
    right: [
      { id: "a", label: "a", text: "on a weekend trip." },
      { id: "b", label: "b", text: "to drive a lorry." },
      { id: "c", label: "c", text: "because I don’t want to be late again." },
      { id: "d", label: "d", text: "wear a uniform at her new job." },
      { id: "e", label: "e", text: "leave so soon." },
      { id: "f", label: "f", text: "to take our passports." }
    ]
  },
  {
    id: "u2l2-ministry-modals",
    sourcePage: 9,
    type: "choice",
    sourceExerciseLabel: "وزاريات",
    instruction: "",
    items: [
      { id: "mm1", number: 1, before: "You are driving too fast! You ", after: " slow down.", options: ["have to", "needn’t"], answer: "have to", maxMarks: 2.25 },
      { id: "mm2", number: 2, before: "Hiba ", after: " go to the supermarket today because Dana went yesterday.", options: ["needn’t", "mustn’t"], answer: "needn’t", maxMarks: 2.25 },
      { id: "mm3", number: 3, before: "You ", after: " speak to the driver when the bus is moving. It is dangerous.", options: ["mustn’t", "don’t have to"], answer: "mustn’t", maxMarks: 2.25 },
      { id: "mm4", number: 4, before: "You ", after: " smoke in hospitals.", options: ["mustn’t", "don’t have to"], answer: "mustn’t", maxMarks: 2.25 },
      { id: "mm5", number: 5, before: "Drivers ", after: " jump red signals.", options: ["mustn’t", "don’t have to"], answer: "mustn’t", maxMarks: 2.25 },
      { id: "mm6", number: 6, before: "You ", after: " give me a lift. I’ll take the bus.", options: ["mustn’t", "don’t have to"], answer: "don’t have to", maxMarks: 2.25 },
      { id: "mm7", number: 7, before: "You ", after: " go to the store today. There is plenty of food in the fridge.", options: ["must", "needn’t"], answer: "needn’t", maxMarks: 2.25 }
    ]
  },
  {
    id: "u2l2-irregular-verbs-table",
    sourcePage: 10,
    type: "verb-table",
    sourceExerciseLabel: "",
    instruction: "Complete the following table. Write the past simple and the past participle of the verbs below.",
    rows: [
      { base: "hang", past: "hung", participle: "hung", sample: true },
      { base: "run", pastId: "tb-run-past", partId: "tb-run-part", past: "ran", participle: "run", pastMarks: 1.00, partMarks: 1.00 },
      { base: "come", pastId: "tb-come-past", partId: "tb-come-part", past: "came", participle: "come", pastMarks: 1.00, partMarks: 1.00 },
      { base: "wake", pastId: "tb-wake-past", partId: "tb-wake-part", past: "woke", participle: "woken", pastMarks: 1.00, partMarks: 1.00 },
      { base: "wear", pastId: "tb-wear-past", partId: "tb-wear-part", past: "wore", participle: "worn", pastMarks: 1.00, partMarks: 1.00 },
      { base: "hold", pastId: "tb-hold-past", partId: "tb-hold-part", past: "held", participle: "held", pastMarks: 1.00, partMarks: 1.00 }
    ]
  }
];
