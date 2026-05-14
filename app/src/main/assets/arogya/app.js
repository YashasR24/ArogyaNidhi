const translations = {
  en: {
    appName: "Arogya-Nidhi",
    domain: "Health Scheme Eligibility Checker",
    offline: "Offline ready",
    heroCopy: "A simple digital health counselor for rural families: eligibility, documents, hospitals, and next steps in one place.",
    startHere: "Start here",
    homeTitle: "Check your family’s eligibility in 2 minutes.",
    homeBody: "Answer five guided questions. Results change instantly based on income, BPL status, occupation, and state.",
    startQuiz: "Start Quiz",
    schemes: "Schemes",
    documents: "Documents",
    hospitals: "Hospitals",
    exploreTitle: "Explore the app",
    version: "v1 prototype",
    featureSchemes: "Scheme Library",
    featureSchemesText: "Browse benefits, eligibility, and application steps.",
    featureDocs: "Document Wallet",
    featureDocsText: "Tick off Aadhaar, BPL, income certificate, and more.",
    featureHospitals: "Hospital Finder",
    featureHospitalsText: "Search district-wise empaneled hospitals.",
    featureGuide: "AI Help Desk",
    featureGuideText: "Ask common scheme questions in simple language.",
    journeyTitle: "Your next steps",
    quizTitle: "Eligibility Quiz",
    back: "Back",
    next: "Next",
    seeResults: "See Results",
    matchedFor: "Matched for your answers",
    schemesTitle: "Scheme Library",
    matched: "Matched",
    allSchemes: "All schemes",
    preVisit: "Pre-visit checklist",
    documentsTitle: "Document Wallet",
    reset: "Reset",
    finder: "District-wise finder",
    hospitalsTitle: "Empaneled Hospitals",
    district: "District",
    search: "Search",
    searchPlaceholder: "Name, area, or scheme",
    shareable: "Shareable summary",
    reportTitle: "Eligibility Report",
    copyReport: "Copy report text",
    simpleHelp: "Simple help",
    guideTitle: "AI Help Desk",
    askDocs: "Which documents should I carry?",
    askHospital: "Where can I go for treatment?",
    askIncome: "Why does income matter?",
    navHome: "Home",
    navQuiz: "Quiz",
    navSchemes: "Schemes",
    navHospitals: "Hospitals",
    navReport: "Report",
    allDistricts: "All districts",
    noSchemes: "No matching scheme found. Try checking income, state, or BPL details.",
    noHospitals: "No hospitals match this search.",
    resultLine: "You are eligible for {count} scheme(s). The list is ranked by need and fit.",
    documentsFor: "Documents for",
    accepts: "Accepts",
    phone: "Phone",
    address: "Address",
    step: "Step {current} of {total}",
    eligibilityScore: "Eligibility score",
    benefit: "Maximum benefit",
    eligible: "Eligible population",
    apply: "How to apply",
    saved: "Copied",
    reportIntro: "Take this summary to a hospital help desk, ASHA worker, NGO worker, or district health office.",
    checklistDone: "{done}/{total} ready",
    journey: [
      ["Answer quiz", "Complete five family questions."],
      ["Review schemes", "Open scheme cards and note benefit limits."],
      ["Prepare documents", "Tick off papers before visiting an office."],
      ["Find hospital", "Search by district and accepted scheme."]
    ],
    botWelcome: "Namaste. I can explain schemes, documents, or hospitals using your current quiz answers.",
    bot: {
      documents: "Carry Aadhaar, income proof, residence proof, and any BPL or ration card. The Document Wallet shows the exact list for each matched scheme.",
      hospital: "Open Hospital Finder, choose your district, then search by hospital or scheme name. The list only uses local offline sample data in this prototype.",
      income: "Income helps separate BPL, low-income, and moderate-income schemes. In this app, changing income or BPL status changes the result deterministically."
    },
    questions: [
      { title: "Which state does your family live in?", help: "State schemes vary. Choose the state where you will apply.", options: ["Karnataka", "Uttar Pradesh", "Bihar", "Maharashtra", "Other"] },
      { title: "What is your annual family income?", help: "Enter approximate yearly income in rupees.", inputLabel: "Annual income" },
      { title: "Does your family have a BPL card?", help: "BPL means Below Poverty Line card.", options: ["Yes", "No"] },
      { title: "What is the main occupation category?", help: "Select the closest match for the earning member.", options: ["Daily wage", "Farmer", "Unorganized worker", "Salaried", "Other"] },
      { title: "How many family members need coverage?", help: "Include adults, children, and elderly dependents.", inputLabel: "Family members" }
    ]
  },
  hi: {
    appName: "आरोग्य-निधि",
    domain: "स्वास्थ्य योजना पात्रता जांच",
    offline: "ऑफलाइन तैयार",
    heroCopy: "ग्रामीण परिवारों के लिए सरल डिजिटल स्वास्थ्य सलाहकार: पात्रता, दस्तावेज, अस्पताल और अगले कदम एक जगह।",
    startHere: "यहां से शुरू करें",
    homeTitle: "2 मिनट में अपने परिवार की पात्रता जांचें।",
    homeBody: "पांच आसान सवालों के जवाब दें। आय, BPL स्थिति, व्यवसाय और राज्य के आधार पर परिणाम तुरंत बदलते हैं।",
    startQuiz: "क्विज शुरू करें",
    schemes: "योजनाएं",
    documents: "दस्तावेज",
    hospitals: "अस्पताल",
    exploreTitle: "ऐप देखें",
    version: "v1 प्रोटोटाइप",
    featureSchemes: "योजना लाइब्रेरी",
    featureSchemesText: "लाभ, पात्रता और आवेदन प्रक्रिया देखें।",
    featureDocs: "दस्तावेज वॉलेट",
    featureDocsText: "आधार, BPL, आय प्रमाण पत्र आदि टिक करें।",
    featureHospitals: "अस्पताल खोज",
    featureHospitalsText: "जिले के अनुसार सूचीबद्ध अस्पताल खोजें।",
    featureGuide: "AI सहायता डेस्क",
    featureGuideText: "सरल भाषा में योजना सवाल पूछें।",
    journeyTitle: "आपके अगले कदम",
    quizTitle: "पात्रता क्विज",
    back: "पीछे",
    next: "आगे",
    seeResults: "परिणाम देखें",
    matchedFor: "आपके जवाबों के आधार पर",
    schemesTitle: "योजना लाइब्रेरी",
    matched: "मिले हुए",
    allSchemes: "सभी योजनाएं",
    preVisit: "जाने से पहले सूची",
    documentsTitle: "दस्तावेज वॉलेट",
    reset: "रीसेट",
    finder: "जिला अनुसार खोज",
    hospitalsTitle: "सूचीबद्ध अस्पताल",
    district: "जिला",
    search: "खोज",
    searchPlaceholder: "नाम, क्षेत्र या योजना",
    shareable: "साझा करने योग्य सारांश",
    reportTitle: "पात्रता रिपोर्ट",
    copyReport: "रिपोर्ट टेक्स्ट कॉपी करें",
    simpleHelp: "सरल सहायता",
    guideTitle: "AI सहायता डेस्क",
    askDocs: "कौन से दस्तावेज साथ ले जाएं?",
    askHospital: "इलाज के लिए कहां जाएं?",
    askIncome: "आय क्यों जरूरी है?",
    navHome: "होम",
    navQuiz: "क्विज",
    navSchemes: "योजनाएं",
    navHospitals: "अस्पताल",
    navReport: "रिपोर्ट",
    allDistricts: "सभी जिले",
    noSchemes: "कोई योजना नहीं मिली। आय, राज्य या BPL जानकारी दोबारा जांचें।",
    noHospitals: "इस खोज से कोई अस्पताल नहीं मिला।",
    resultLine: "आप {count} योजना के लिए पात्र हैं। सूची जरूरत और फिट के आधार पर है।",
    documentsFor: "दस्तावेज",
    accepts: "स्वीकार करता है",
    phone: "फोन",
    address: "पता",
    step: "चरण {current} / {total}",
    eligibilityScore: "पात्रता स्कोर",
    benefit: "अधिकतम लाभ",
    eligible: "पात्र लोग",
    apply: "आवेदन कैसे करें",
    saved: "कॉपी हो गया",
    reportIntro: "यह सारांश अस्पताल हेल्प डेस्क, ASHA, NGO कार्यकर्ता या जिला स्वास्थ्य कार्यालय में दिखा सकते हैं।",
    checklistDone: "{done}/{total} तैयार",
    journey: [
      ["क्विज भरें", "परिवार से जुड़े पांच सवाल पूरे करें।"],
      ["योजनाएं देखें", "लाभ सीमा और पात्रता नोट करें।"],
      ["दस्तावेज तैयार करें", "ऑफिस जाने से पहले कागज टिक करें।"],
      ["अस्पताल खोजें", "जिले और योजना के आधार पर अस्पताल खोजें।"]
    ],
    botWelcome: "नमस्ते। मैं आपके क्विज जवाबों के आधार पर योजना, दस्तावेज या अस्पताल समझा सकता हूं।",
    bot: {
      documents: "आधार, आय प्रमाण, निवास प्रमाण और BPL/राशन कार्ड साथ रखें। दस्तावेज वॉलेट हर योजना की सही सूची दिखाता है।",
      hospital: "अस्पताल खोज खोलें, जिला चुनें, फिर अस्पताल या योजना नाम से खोजें। यह प्रोटोटाइप लोकल ऑफलाइन सैंपल डेटा उपयोग करता है।",
      income: "आय से BPL, कम आय और मध्यम आय योजनाएं अलग होती हैं। इस ऐप में आय या BPL बदलने से परिणाम तय तरीके से बदलता है।"
    },
    questions: [
      { title: "आपका परिवार किस राज्य में रहता है?", help: "राज्य योजनाएं अलग हो सकती हैं। जहां आवेदन करना है वह राज्य चुनें।", options: ["कर्नाटक", "उत्तर प्रदेश", "बिहार", "महाराष्ट्र", "अन्य"] },
      { title: "परिवार की वार्षिक आय कितनी है?", help: "रुपये में लगभग सालाना आय लिखें।", inputLabel: "वार्षिक आय" },
      { title: "क्या आपके परिवार के पास BPL कार्ड है?", help: "BPL का मतलब गरीबी रेखा से नीचे कार्ड है।", options: ["हां", "नहीं"] },
      { title: "मुख्य व्यवसाय श्रेणी क्या है?", help: "कमाने वाले सदस्य के लिए सबसे नजदीकी विकल्प चुनें।", options: ["दैनिक मजदूरी", "किसान", "असंगठित कामगार", "वेतनभोगी", "अन्य"] },
      { title: "कितने परिवार सदस्यों को कवरेज चाहिए?", help: "बच्चे, बुजुर्ग और आश्रितों को शामिल करें।", inputLabel: "परिवार सदस्य" }
    ]
  }
};

const schemes = [
  {
    id: "pmjay",
    image: "assets/scheme-pmjay.png",
    name: { en: "Ayushman Bharat PM-JAY", hi: "आयुष्मान भारत PM-JAY" },
    benefit: { en: "Up to Rs 5,00,000 per family per year", hi: "प्रति परिवार प्रति वर्ष 5,00,000 रुपये तक" },
    eligible: { en: "Low-income, BPL, daily wage, farmer, and unorganized worker families.", hi: "कम आय, BPL, दैनिक मजदूर, किसान और असंगठित कामगार परिवार।" },
    documents: { en: ["Aadhaar card", "Ration card or BPL card", "Income certificate", "Family ID or SECC details", "Passport-size photo"], hi: ["आधार कार्ड", "राशन कार्ड या BPL कार्ड", "आय प्रमाण पत्र", "परिवार ID या SECC विवरण", "पासपोर्ट फोटो"] },
    procedure: { en: ["Visit the nearest empaneled hospital or Ayushman help desk.", "Share Aadhaar and ration/BPL details.", "Confirm eligibility and receive treatment approval."], hi: ["नजदीकी सूचीबद्ध अस्पताल या आयुष्मान हेल्प डेस्क जाएं।", "आधार और राशन/BPL विवरण दें।", "पात्रता पुष्टि कर इलाज की मंजूरी लें।"] }
  },
  {
    id: "state-bpl",
    image: "assets/scheme-state-bpl.png",
    name: { en: "State BPL Health Card", hi: "राज्य BPL स्वास्थ्य कार्ड" },
    benefit: { en: "Free or subsidized treatment at state hospitals", hi: "राज्य अस्पतालों में मुफ्त या रियायती इलाज" },
    eligible: { en: "Families with BPL card or annual income below Rs 1,20,000.", hi: "BPL कार्ड वाले या 1,20,000 रुपये से कम वार्षिक आय वाले परिवार।" },
    documents: { en: ["BPL card", "Aadhaar card", "Residence proof", "Income certificate", "Recent family photo"], hi: ["BPL कार्ड", "आधार कार्ड", "निवास प्रमाण", "आय प्रमाण पत्र", "हाल की परिवार फोटो"] },
    procedure: { en: ["Go to taluk or district health office.", "Submit form with BPL and residence documents.", "Collect card or approval slip after verification."], hi: ["तालुक या जिला स्वास्थ्य कार्यालय जाएं।", "BPL और निवास दस्तावेज के साथ फॉर्म जमा करें।", "जांच के बाद कार्ड या स्वीकृति पर्ची लें।"] }
  },
  {
    id: "jsy",
    image: "assets/scheme-jsy.png",
    name: { en: "Janani Suraksha Yojana", hi: "जननी सुरक्षा योजना" },
    benefit: { en: "Cash assistance and maternity support", hi: "नकद सहायता और मातृत्व सहयोग" },
    eligible: { en: "Low-income pregnant women, especially BPL and rural households.", hi: "कम आय वाली गर्भवती महिलाएं, खासकर BPL और ग्रामीण परिवार।" },
    documents: { en: ["Mother's Aadhaar card", "Bank passbook", "BPL card if available", "ANC registration card", "Residence proof"], hi: ["माता का आधार कार्ड", "बैंक पासबुक", "BPL कार्ड यदि उपलब्ध हो", "ANC पंजीकरण कार्ड", "निवास प्रमाण"] },
    procedure: { en: ["Register pregnancy with ASHA/PHC.", "Carry ANC card during hospital visit.", "Submit bank details for assistance transfer."], hi: ["ASHA/PHC में गर्भावस्था पंजीकृत करें।", "अस्पताल जाते समय ANC कार्ड रखें।", "सहायता राशि के लिए बैंक विवरण दें।"] }
  },
  {
    id: "worker",
    image: "assets/scheme-worker.png",
    name: { en: "Unorganized Worker Health Support", hi: "असंगठित कामगार स्वास्थ्य सहायता" },
    benefit: { en: "Subsidized hospitalization and accident support", hi: "रियायती अस्पताल इलाज और दुर्घटना सहायता" },
    eligible: { en: "Registered unorganized workers, daily wage workers, and small farmers.", hi: "पंजीकृत असंगठित कामगार, दैनिक मजदूर और छोटे किसान।" },
    documents: { en: ["Aadhaar card", "Worker registration card", "Income certificate", "Bank passbook", "Hospital estimate"], hi: ["आधार कार्ड", "कामगार पंजीकरण कार्ड", "आय प्रमाण पत्र", "बैंक पासबुक", "अस्पताल अनुमान"] },
    procedure: { en: ["Register or verify worker status at labour office.", "Submit hospital estimate and ID proof.", "Receive approval before planned treatment where possible."], hi: ["लेबर ऑफिस में कामगार स्थिति पंजीकृत या सत्यापित करें।", "अस्पताल अनुमान और पहचान पत्र जमा करें।", "योजना अनुसार इलाज से पहले स्वीकृति लें।"] }
  },
  {
    id: "mh-card",
    image: "assets/scheme-maharashtra.png",
    name: { en: "Maharashtra Health Assistance Card", hi: "महाराष्ट्र स्वास्थ्य सहायता कार्ड" },
    benefit: { en: "State-supported treatment for eligible residents", hi: "पात्र निवासियों के लिए राज्य समर्थित इलाज" },
    eligible: { en: "Maharashtra residents with low income or vulnerable occupation category.", hi: "कम आय या कमजोर व्यवसाय श्रेणी वाले महाराष्ट्र निवासी।" },
    documents: { en: ["Aadhaar card", "Maharashtra residence proof", "Income certificate", "Ration card", "Hospital referral"], hi: ["आधार कार्ड", "महाराष्ट्र निवास प्रमाण", "आय प्रमाण पत्र", "राशन कार्ड", "अस्पताल रेफरल"] },
    procedure: { en: ["Visit district health office or empaneled hospital desk.", "Verify residence and income documents.", "Use approval slip at listed hospitals."], hi: ["जिला स्वास्थ्य कार्यालय या सूचीबद्ध अस्पताल डेस्क जाएं।", "निवास और आय दस्तावेज सत्यापित करें।", "सूचीबद्ध अस्पताल में स्वीकृति पर्ची उपयोग करें।"] }
  }
];

const hospitals = [
  { name: "District General Hospital", district: "Bengaluru Rural", image: "assets/hospital-bengaluru.png", address: "Doddaballapura Road, Bengaluru Rural", phone: "080-2456-1100", schemes: ["pmjay", "state-bpl", "worker"] },
  { name: "KC General Hospital", district: "Bengaluru Urban", image: "assets/hospital-bengaluru.png", address: "Malleshwaram, Bengaluru", phone: "080-2334-1771", schemes: ["pmjay", "state-bpl"] },
  { name: "Mysuru Medical College Hospital", district: "Mysuru", image: "assets/hospital-mysuru.png", address: "Irwin Road, Mysuru", phone: "0821-2520-512", schemes: ["pmjay", "state-bpl", "worker"] },
  { name: "KIMS Hospital", district: "Hubballi", image: "assets/hospital-hubballi.png", address: "Vidyanagar, Hubballi", phone: "0836-2370-055", schemes: ["pmjay", "state-bpl"] },
  { name: "King George Medical University Hospital", district: "Lucknow", image: "assets/hospital-lucknow.png", address: "Shah Mina Road, Lucknow", phone: "0522-2257-450", schemes: ["pmjay", "jsy"] },
  { name: "Patna Medical College Hospital", district: "Patna", image: "assets/hospital-patna.png", address: "Ashok Rajpath, Patna", phone: "0612-2300-344", schemes: ["pmjay", "jsy", "state-bpl"] },
  { name: "Sassoon General Hospital", district: "Pune", image: "assets/hospital-mumbai-pune.png", address: "Station Road, Pune", phone: "020-2612-8000", schemes: ["pmjay", "mh-card", "worker"] },
  { name: "JJ Hospital", district: "Mumbai", image: "assets/hospital-mumbai-pune.png", address: "Byculla, Mumbai", phone: "022-2373-5555", schemes: ["pmjay", "mh-card", "jsy"] }
];

const state = {
  language: localStorage.getItem("arogya-language") || "en",
  screen: "home",
  step: 0,
  schemeMode: "matched",
  answers: { state: "Karnataka", income: 90000, bpl: "Yes", occupation: "Daily wage", familySize: 4 },
  matches: []
};

const answerKeys = ["state", "income", "bpl", "occupation", "familySize"];

function t(path) {
  return path.split(".").reduce((value, part) => value?.[part], translations[state.language]) || path;
}

function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function normalizeHindiValue(value) {
  return {
    "कर्नाटक": "Karnataka",
    "उत्तर प्रदेश": "Uttar Pradesh",
    "बिहार": "Bihar",
    "महाराष्ट्र": "Maharashtra",
    "अन्य": "Other",
    "हां": "Yes",
    "नहीं": "No",
    "दैनिक मजदूरी": "Daily wage",
    "किसान": "Farmer",
    "असंगठित कामगार": "Unorganized worker",
    "वेतनभोगी": "Salaried"
  }[value] || value;
}

function scoreScheme(scheme, answers) {
  const income = Number(answers.income) || 0;
  const familySize = Number(answers.familySize) || 1;
  const vulnerableOccupation = ["Daily wage", "Farmer", "Unorganized worker"].includes(answers.occupation);
  const isLowIncome = income <= 120000;
  const isModerateIncome = income <= 250000;
  const isBpl = answers.bpl === "Yes";
  const rules = {
    pmjay: (isBpl ? 60 : 0) + (isLowIncome ? 25 : 0) + (vulnerableOccupation ? 15 : 0) + (familySize >= 4 ? 10 : 0),
    "state-bpl": (isBpl ? 55 : 0) + (isLowIncome ? 35 : 0) + (answers.state !== "Other" ? 10 : 0),
    jsy: (isBpl || isLowIncome ? 35 : 0) + (familySize >= 2 ? 10 : 0),
    worker: (vulnerableOccupation ? 55 : 0) + (isModerateIncome ? 25 : 0) + (isBpl ? 10 : 0),
    "mh-card": (answers.state === "Maharashtra" ? 55 : 0) + (isModerateIncome ? 25 : 0) + (vulnerableOccupation ? 10 : 0)
  };
  return Math.min(rules[scheme.id] || 0, 100);
}

function matchSchemes() {
  state.matches = schemes
    .map((scheme) => ({ scheme, score: scoreScheme(scheme, state.answers) }))
    .filter((match) => match.score >= 35)
    .sort((a, b) => b.score - a.score);
}

function applyTranslations() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  document.querySelector("#languageToggle").textContent = state.language === "en" ? "हिंदी" : "EN";
}

function go(screen) {
  state.screen = screen;
  document.querySelectorAll(".screen").forEach((node) => node.classList.toggle("active", node.id === `${screen}Screen`));
  document.querySelectorAll(".bottom-nav button").forEach((node) => node.classList.toggle("active", node.dataset.go === screen));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function checklistKey(schemeId, doc) {
  return `arogya-check-${schemeId}-${doc}`;
}

function getChecklistStats() {
  const docs = state.matches.flatMap(({ scheme }) => scheme.documents[state.language].map((doc) => ({ schemeId: scheme.id, doc })));
  const done = docs.filter(({ schemeId, doc }) => localStorage.getItem(checklistKey(schemeId, doc)) === "true").length;
  return { done, total: docs.length };
}

function renderHome() {
  const matchedSchemeIds = new Set(state.matches.map(({ scheme }) => scheme.id));
  const hospitalCount = hospitals.filter((hospital) => hospital.schemes.some((id) => matchedSchemeIds.has(id))).length;
  const stats = getChecklistStats();
  document.querySelector("#homeMatchCount").textContent = state.matches.length;
  document.querySelector("#homeDocCount").textContent = stats.total;
  document.querySelector("#homeHospitalCount").textContent = hospitalCount;
  document.querySelector("#journeyList").innerHTML = t("journey").map(([title, body], index) => `
    <div class="timeline-item">
      <span class="timeline-dot">${index + 1}</span>
      <p><strong>${title}</strong>${body}</p>
    </div>
  `).join("");
}

function renderQuiz() {
  const question = t("questions")[state.step];
  const key = answerKeys[state.step];
  document.querySelector("#stepLabel").textContent = format(t("step"), { current: state.step + 1, total: answerKeys.length });
  document.querySelector("#progressBar").style.width = `${((state.step + 1) / answerKeys.length) * 100}%`;
  document.querySelector("#backButton").disabled = state.step === 0;
  document.querySelector("#nextButton").textContent = state.step === answerKeys.length - 1 ? t("seeResults") : t("next");

  let control = "";
  if (question.options) {
    control = `<div class="choice-grid">${question.options.map((label) => {
      const value = normalizeHindiValue(label);
      const active = state.answers[key] === value ? " active" : "";
      return `<button class="choice${active}" type="button" data-value="${value}"><span class="choice-dot"></span><span>${label}</span></button>`;
    }).join("")}</div>`;
  } else {
    const min = key === "familySize" ? 1 : 0;
    control = `<label class="field"><span>${question.inputLabel}</span><input type="number" min="${min}" inputmode="numeric" value="${state.answers[key]}" /></label>`;
  }

  const form = document.querySelector("#quizForm");
  form.innerHTML = `<h3>${question.title}</h3><p class="question-help">${question.help}</p>${control}`;
  form.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      state.answers[key] = button.dataset.value;
      renderAll();
    });
  });
  const input = form.querySelector("input");
  if (input) {
    input.addEventListener("input", () => {
      state.answers[key] = Number(input.value);
      renderAll();
    });
  }
}

function visibleSchemeMatches() {
  if (state.schemeMode === "all") {
    return schemes.map((scheme) => ({ scheme, score: scoreScheme(scheme, state.answers) })).sort((a, b) => b.score - a.score);
  }
  return state.matches;
}

function renderSchemes() {
  document.querySelector("#resultSummary").textContent = state.matches.length ? format(t("resultLine"), { count: state.matches.length }) : t("noSchemes");
  document.querySelectorAll("[data-scheme-mode]").forEach((button) => button.classList.toggle("active", button.dataset.schemeMode === state.schemeMode));
  const list = document.querySelector("#schemesList");
  const matches = visibleSchemeMatches();
  if (!matches.length) {
    list.innerHTML = `<div class="empty">${t("noSchemes")}</div>`;
    return;
  }
  list.innerHTML = matches.map(({ scheme, score }, index) => `
    <article class="scheme-card">
      <img class="card-image" src="${scheme.image}" alt="" />
      <div class="scheme-meta">
        <span class="tag blue">#${index + 1}</span>
        <span class="tag gold">${scheme.benefit[state.language]}</span>
      </div>
      <h3>${scheme.name[state.language]}</h3>
      <p><strong>${t("eligible")}:</strong> ${scheme.eligible[state.language]}</p>
      <p><strong>${t("eligibilityScore")}:</strong> ${score}/100</p>
      <p><strong>${t("apply")}:</strong></p>
      <ol class="procedure">${scheme.procedure[state.language].map((step) => `<li>${step}</li>`).join("")}</ol>
    </article>
  `).join("");
}

function renderDocuments() {
  const list = document.querySelector("#documentList");
  const stats = getChecklistStats();
  document.querySelector("#docProgressText").textContent = format(t("checklistDone"), stats);
  document.querySelector("#docProgressBar").style.width = stats.total ? `${(stats.done / stats.total) * 100}%` : "0%";
  if (!state.matches.length) {
    list.innerHTML = `<div class="empty">${t("noSchemes")}</div>`;
    return;
  }
  list.innerHTML = state.matches.map(({ scheme }) => `
    <article class="document-card">
      <h3>${t("documentsFor")} ${scheme.name[state.language]}</h3>
      ${scheme.documents[state.language].map((doc) => {
        const checked = localStorage.getItem(checklistKey(scheme.id, doc)) === "true" ? "checked" : "";
        return `<label class="check-row"><input type="checkbox" data-scheme="${scheme.id}" data-doc="${doc}" ${checked} /><span>${doc}</span></label>`;
      }).join("")}
    </article>
  `).join("");
  list.querySelectorAll("input[type='checkbox']").forEach((box) => {
    box.addEventListener("change", () => {
      localStorage.setItem(checklistKey(box.dataset.scheme, box.dataset.doc), box.checked);
      renderAll();
    });
  });
}

function renderDistricts() {
  const select = document.querySelector("#districtFilter");
  const current = select.value;
  const districts = [...new Set(hospitals.map((hospital) => hospital.district))].sort();
  select.innerHTML = `<option value="">${t("allDistricts")}</option>${districts.map((district) => `<option value="${district}">${district}</option>`).join("")}`;
  select.value = districts.includes(current) ? current : "";
}

function renderHospitals() {
  const list = document.querySelector("#hospitalList");
  const district = document.querySelector("#districtFilter").value;
  const query = document.querySelector("#hospitalSearch").value.trim().toLowerCase();
  const matchedSchemeIds = new Set(state.matches.map(({ scheme }) => scheme.id));
  const visible = hospitals.filter((hospital) => {
    const accepted = hospital.schemes.map((id) => schemes.find((scheme) => scheme.id === id)?.name[state.language]).join(" ");
    const text = `${hospital.name} ${hospital.address} ${hospital.district} ${accepted}`.toLowerCase();
    const schemeOk = !matchedSchemeIds.size || hospital.schemes.some((id) => matchedSchemeIds.has(id));
    return (!district || hospital.district === district) && (!query || text.includes(query)) && schemeOk;
  });
  list.innerHTML = visible.length ? visible.map((hospital) => {
    const accepted = hospital.schemes.map((id) => schemes.find((scheme) => scheme.id === id)?.name[state.language]).filter(Boolean).join(", ");
    return `<article class="hospital-card">
      <img class="card-image" src="${hospital.image}" alt="" />
      <h3>${hospital.name}</h3>
      <p><strong>${t("address")}:</strong> ${hospital.address}</p>
      <p><strong>${t("phone")}:</strong> ${hospital.phone}</p>
      <span class="tag">${hospital.district}</span>
      <p><strong>${t("accepts")}:</strong> ${accepted}</p>
    </article>`;
  }).join("") : `<div class="empty">${t("noHospitals")}</div>`;
}

function buildReportText() {
  const schemeNames = state.matches.map(({ scheme }) => scheme.name[state.language]).join(", ") || t("noSchemes");
  return [
    t("reportTitle"),
    `${t("district")}: ${state.answers.state}`,
    `Income: Rs ${Number(state.answers.income || 0).toLocaleString("en-IN")}`,
    `BPL: ${state.answers.bpl}`,
    `Occupation: ${state.answers.occupation}`,
    `Family size: ${state.answers.familySize}`,
    `${t("schemes")}: ${schemeNames}`
  ].join("\n");
}

function renderReport() {
  const report = buildReportText().split("\n").map((line) => `<p>${line}</p>`).join("");
  document.querySelector("#reportCard").innerHTML = `<p>${t("reportIntro")}</p>${report}`;
}

function renderChat() {
  const box = document.querySelector("#chatBox");
  if (!box.dataset.ready) {
    box.dataset.ready = "true";
    box.innerHTML = `<div class="chat-message bot">${t("botWelcome")}</div>`;
  }
}

function renderAll() {
  matchSchemes();
  applyTranslations();
  renderHome();
  renderQuiz();
  renderSchemes();
  renderDistricts();
  renderHospitals();
  renderDocuments();
  renderReport();
  renderChat();
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => go(button.dataset.go));
});

document.querySelector("#nextButton").addEventListener("click", () => {
  if (state.step < answerKeys.length - 1) {
    state.step += 1;
    renderQuiz();
  } else {
    renderAll();
    go("schemes");
  }
});

document.querySelector("#backButton").addEventListener("click", () => {
  if (state.step > 0) {
    state.step -= 1;
    renderQuiz();
  }
});

document.querySelector("#languageToggle").addEventListener("click", () => {
  state.language = state.language === "en" ? "hi" : "en";
  localStorage.setItem("arogya-language", state.language);
  document.querySelector("#chatBox").dataset.ready = "";
  renderAll();
});

document.querySelectorAll("[data-scheme-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.schemeMode = button.dataset.schemeMode;
    renderSchemes();
  });
});

document.querySelector("#districtFilter").addEventListener("change", renderHospitals);
document.querySelector("#hospitalSearch").addEventListener("input", renderHospitals);
document.querySelector("#resetChecklist").addEventListener("click", () => {
  Object.keys(localStorage).filter((key) => key.startsWith("arogya-check-")).forEach((key) => localStorage.removeItem(key));
  renderAll();
});

document.querySelector("#copyReport").addEventListener("click", async (event) => {
  try {
    await navigator.clipboard.writeText(buildReportText());
    event.currentTarget.textContent = t("saved");
    setTimeout(() => { event.currentTarget.textContent = t("copyReport"); }, 1200);
  } catch {
    event.currentTarget.textContent = buildReportText();
  }
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.question;
    const box = document.querySelector("#chatBox");
    box.insertAdjacentHTML("beforeend", `<div class="chat-message user">${button.textContent}</div><div class="chat-message bot">${t(`bot.${key}`)}</div>`);
  });
});

renderAll();
