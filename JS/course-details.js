/*
  COURSE-DETAILS.JS
  CareerUp course-detail data.
*/

const careerUpCourseDetails = [
  {
    id: "computer-science",
    name: "Computer Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    competition: "High Competition",
    duration: "4 Years Duration",
    cutoff: "240 - 270 (JAMB)",
    demand: "Very High",
    universityCount: "45 accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, UNIBEN +42",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics.",
    overview:
      "Computer Science deals with the theoretical foundations of information and computation, along with practical techniques for their implementation and application. In Nigeria, it is one of the fastest-growing fields due to the rapid expansion of the fintech and technology ecosystems.",
    learn: [
      "Algorithms, Data Structures, and Software Design",
      "Web and Mobile Application Development",
      "Database Architecture & SQL Systems",
      "Artificial Intelligence & Machine Learning Basics",
      "Cybersecurity Fundamentals & Computer Networking"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry or Computer Studies"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology or Economics/Further Math"
    ],
    careers: [
      ["Software Engineer", "Build web, desktop, and backend platforms for technology companies."],
      ["Data Scientist / Analyst", "Analyze corporate data trends to optimize business strategies."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "265+", competition: "High", badge: "badge-warning" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "258+", competition: "High", badge: "badge-warning" },
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "250+", competition: "Medium-High", badge: "badge-info" }
    ]
  },
  {
    id: "medicine-surgery",
    name: "Medicine & Surgery",
    degree: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
    faculty: "Faculty of Medical Sciences",
    competition: "Very High Competition",
    duration: "5 - 6 Years Duration",
    cutoff: "280 - 300+ (JAMB)",
    demand: "Very High",
    universityCount: "45+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, ABU +25",
    tags: ["Bio", "Physics", "Chemistry"],
    summary: "5 O'Level Credits in 1 sitting only.",
    overview:
      "Medicine and Surgery is the branch of health science concerned with maintaining health and restoring it by treating disease, injury and illness. It requires strong academic preparation and rigorous clinical training.",
    learn: [
      "Human Anatomy, Physiology & Biochemistry",
      "Pathology & Medical Microbiology",
      "Pharmacology & Therapeutics",
      "Clinical Skills & Patient Examination",
      "Surgery, Obstetrics, Gynecology & Pediatrics"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Medical Doctor / Physician", "Diagnose, treat and manage patients' medical conditions."],
      ["Surgeon", "Perform surgical procedures to treat injuries and diseases."],
      ["Specialist Consultant (Cardiology, Neurology, etc.)", "Provide advanced medical care in specialized clinical fields."],
      ["Medical Researcher / Lecturer", "Conduct medical research and teach future healthcare professionals."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "280+", competition: "Very High", badge: "badge-warning" },
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "280+", competition: "Very High", badge: "badge-warning" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "280+", competition: "Very High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "275+", competition: "Very High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "270+", competition: "Very High", badge: "badge-warning" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "270+", competition: "Very High", badge: "badge-warning" },
      { name: "Federal University of Health Sciences, Azare (FUHSA)", location: "Azare, Bauchi State", cutoff: "270+", competition: "High", badge: "badge-warning" }
    ]
  },
  {
    id: "law",
    name: "Law",
    degree: "Bachelor of Laws (LL.B.)",
    faculty: "Faculty of Law",
    competition: "High Competition",
    duration: "5 Years Duration",
    cutoff: "240 - 280 (JAMB)",
    demand: "Very High",
    universityCount: "32+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, UNIZIK +29",
    tags: ["Lit-in-Eng", "Govt", "CRK/IRS"],
    summary: "5 O'Level Credits incl. English Literature.",
    overview:
      "Law is the system of rules that a particular country or community recognizes as regulating the actions of its members and may enforce by the imposition of penalties. In Nigeria, studying law equips students with knowledge of legal principles, critical thinking skills, and the ability to analyze complex legal issues.",
    learn: [
      "Constitutional Law & Human Rights",
      "Criminal Law & Procedure",
      "Contract Law & Commercial Law",
      "Property Law & Land Use",
      "International Law & Public International Law",
      "Legal Research & Writing Skills"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Literature in English",
      "Government or History",
      "One other relevant Arts or Social Science subject"
    ],
    olevel: [
      "English Language",
      "Literature in English",
      "Government",
      "Mathematics (Credit/Pass per university rule)",
      "One other relevant Arts/Social Science subject"
    ],
    careers: [
      ["Corporate Lawyer", "Advise businesses on legal matters and draft commercial contracts."],
      ["Judge / Magistrate", "Preside over court proceedings and make legal rulings."],
      ["Legal Consultant", "Provide expert legal advice to organizations and individuals."],
      ["Barrister / Advocate", "Represent clients in civil and criminal litigation."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "265+", competition: "Very High", badge: "badge-warning" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "260+", competition: "Very High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "255+", competition: "High", badge: "badge-warning" },
      { name: "Nnamdi Azikiwe University (UNIZIK)", location: "Anambra State", cutoff: "250+", competition: "High", badge: "badge-warning" }
    ]
  },
  {
    id: "nursing-science",
    name: "Nursing Science",
    degree: "Bachelor of Nursing Science (B.N.Sc.)",
    faculty: "Faculty of Allied Health Sciences",
    competition: "High Competition",
    duration: "5 Years Duration",
    cutoff: "240 - 280 (JAMB)",
    demand: "Very High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, UNN +20",
    tags: ["Bio", "Physics", "Chem"],
    summary: "5 O'Level Credits incl. Biology & Physics.",
    overview:
      "Nursing Science is a healthcare profession focused on the care of individuals, families, and communities so they may attain, maintain, or recover optimal health. In Nigeria, nurses are essential to the healthcare system across clinical and community settings.",
    learn: [
      "Anatomy, Physiology & Microbiology",
      "Fundamentals of Nursing Practice",
      "Medical-Surgical Nursing",
      "Maternal & Child Health Nursing",
      "Community Health & Mental Health Nursing"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Registered Nurse / Midwife", "Provide direct patient care in hospitals, clinics, and maternity centers."],
      ["Nurse Educator / Lecturer", "Train and mentor student nurses in academic and clinical institutions."],
      ["Clinical Nurse Specialist", "Deliver specialized nursing care in pediatrics, ICU, or oncology."],
      ["Public Health Nurse", "Lead community health education, immunization, and disease prevention programs."]
    ],
    universities: [
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "260+", competition: "Very High", badge: "badge-warning" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "255+", competition: "Very High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "245+", competition: "High", badge: "badge-warning" }
    ]
  },
  {
    id: "accounting",
    name: "Accounting",
    degree: "Bachelor of Science (B.Sc.) Accounting",
    faculty: "Faculty of Management Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 250 (JAMB)",
    demand: "High",
    universityCount: "60 accredited Nigerian Universities",
    shortUnis: "UNILAG, BUK, ABU, UNN +25",
    tags: ["Math", "Economics", "Accounting"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview:
      "Accounting focuses on recording, analysing, auditing and communicating financial information so individuals, businesses and public organisations can make informed decisions.",
    learn: [
      "Financial accounting and reporting",
      "Auditing and assurance",
      "Taxation and public finance",
      "Cost and management accounting",
      "Financial analysis and accounting information systems"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Economics",
      "One other relevant subject (Financial Accounting / Commerce / Government)"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Financial Accounting or Commerce",
      "One other relevant subject"
    ],
    careers: [
      ["Accountant", "Prepare and interpret financial statements and maintain reliable financial records."],
      ["Auditor", "Examine financial records and controls to assess accuracy and compliance."],
      ["Tax Associate", "Help individuals and organisations calculate, report and plan tax obligations."],
      ["Financial Analyst", "Use financial information to support budgeting, investment and business decisions."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "240+", competition: "High", badge: "badge-warning" },
      { name: "University of Benin (UNIBEN)", location: "Edo State", cutoff: "220+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "210+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "210+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "electrical-engineering",
    name: "Electrical Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "Moderate-High",
    duration: "5 Years Duration",
    cutoff: "220 - 260 (JAMB)",
    demand: "High",
    universityCount: "35 accredited Nigerian Universities",
    shortUnis: "UNILAG, ABU, UNN, FUTA +43",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview:
      "Electrical Engineering applies mathematics and physical sciences to electrical power, machines, control systems, electronics and energy infrastructure.",
    learn: [
      "Circuit analysis and electrical machines",
      "Power generation, transmission and distribution",
      "Control and instrumentation",
      "Electrical installation, protection and safety",
      "Renewable energy and industrial systems"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Further Mathematics or Biology/Technical Drawing"
    ],
    careers: [
      ["Power Systems Engineer", "Work on generation, transmission, distribution and protection of electrical power."],
      ["Renewable Energy Engineer", "Design or support solar, storage and other renewable-energy systems."],
      ["Control and Instrumentation Engineer", "Develop systems that monitor and control industrial processes."],
      ["Electrical Design Engineer", "Prepare electrical designs, specifications and safety documentation."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "architecture",
    name: "Architecture",
    degree: "B.Sc. / B.Arch. Architecture",
    faculty: "Faculty of Environmental Design",
    competition: "Moderate-High",
    duration: "4 - 6 Years Duration",
    cutoff: "210 - 250 (JAMB)",
    demand: "Moderate-High",
    universityCount: "22 accredited Nigerian Universities",
    shortUnis: "UNILAG, ATBU, ABU, UNN +28",
    tags: ["Math", "Physics", "Chemistry/Tech Draw"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview:
      "Architecture combines design, building technology, environmental awareness and the study of how people use spaces to create functional, safe and attractive buildings and places.",
    learn: [
      "Architectural design and studio practice",
      "Building construction and materials",
      "Architectural history and theory",
      "Environmental design and sustainability",
      "Building services, digital modelling and technical documentation"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry or Geography / Fine Arts / Technical Drawing"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry or Geography",
      "Fine Arts / Technical Drawing / Economics"
    ],
    careers: [
      ["Architectural Designer", "Develop building concepts, drawings, models and design documentation."],
      ["BIM Specialist", "Use digital building models to coordinate design and construction information."],
      ["Urban Design Assistant", "Help plan public spaces, neighbourhoods and built environments."],
      ["Sustainable Design Consultant", "Support energy-conscious, climate-responsive building design."]
    ],
    universities: [
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "230+", competition: "High", badge: "badge-warning" },
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "Abubakar Tafawa Balewa University (ATBU)", location: "Bauchi State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "economics",
    name: "Economics",
    degree: "Bachelor of Science (B.Sc.) Economics",
    faculty: "Faculty of Social Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 250 (JAMB)",
    demand: "High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNIBEN, ABU +50",
    tags: ["Math", "Economics", "Govt"],
    summary: "5 O'Level Credits incl. English, Math & Econs.",
    overview:
      "Economics examines how societies allocate scarce resources, analyzing production, distribution, consumption, macroeconomic policy, and financial markets.",
    learn: [
      "Microeconomic and Macroeconomic Theory",
      "Econometrics and Quantitative Analysis",
      "Development Economics & Public Policy",
      "Monetary Economics & Banking",
      "International Trade and Finance"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Economics",
      "Mathematics",
      "Government, History, Geography, or Literature"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Government or Geography",
      "One other relevant subject"
    ],
    careers: [
      ["Economic Analyst", "Evaluate market trends, fiscal policies, and economic forecasts."],
      ["Investment Banker", "Advise corporations and governments on capital raising and mergers."],
      ["Policy Researcher", "Conduct socio-economic studies for think tanks and public agencies."],
      ["Business Strategy Consultant", "Guide organizations on pricing, growth, and market entry."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "240+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "Moderate-High",
    duration: "5 Years Duration",
    cutoff: "220 - 260 (JAMB)",
    demand: "High",
    universityCount: "43 accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, FUTA +30",
    tags: ["Math", "Physics", "Chem"],
    summary: "5 O'Level Credits incl. Further Math (Advantage).",
    overview:
      "Mechanical Engineering applies physics, thermodynamics, and materials science to design, analyze, manufacture, and maintain mechanical systems and industrial machinery.",
    learn: [
      "Thermodynamics and Heat Transfer",
      "Fluid Mechanics and Aerodynamics",
      "Machine Design and CAD Modelling",
      "Manufacturing Processes and Materials Science",
      "Automotive and Industrial Plant Engineering"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Further Mathematics or Technical Drawing / Biology"
    ],
    careers: [
      ["Mechanical Design Engineer", "Create mechanical components, HVAC systems, and industrial tools."],
      ["Production / Plant Engineer", "Manage manufacturing lines, maintenance, and plant efficiency."],
      ["Automotive & Aerospace Engineer", "Design and test vehicle propulsion and mechanical subsystems."],
      ["Energy & Piping Engineer", "Work in oil, gas, and power generation infrastructure."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "240+", competition: "High", badge: "badge-warning" },
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "cyber-security",
    name: "Cyber Security",
    degree: "Bachelor of Science (B.Sc.) Cyber Security",
    faculty: "Faculty of Computing / Sciences",
    competition: "High Competition",
    duration: "4 Years Duration",
    cutoff: "220 - 260 (JAMB)",
    demand: "Very High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "FUTA, LAUTECH, ABU +12",
    tags: ["Math", "Physics", "Chem"],
    summary: "5 O'Level Credits incl. Math, Physics & English.",
    overview:
      "Cyber Security focuses on protecting computer networks, cloud systems, financial platforms, and sensitive data from digital attacks, breaches, and unauthorized access.",
    learn: [
      "Network Security & Cryptography",
      "Ethical Hacking & Penetration Testing",
      "Digital Forensics & Incident Response",
      "Operating System & Cloud Security",
      "Information Security Governance & Risk"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry, Biology, or Computer Studies"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology or Computer Studies"
    ],
    careers: [
      ["Security Operations (SOC) Analyst", "Monitor networks and respond to cyber threats in real time."],
      ["Penetration Tester", "Simulate cyberattacks to uncover and patch system vulnerabilities."],
      ["Information Security Officer", "Design security policies and compliance frameworks for enterprises."],
      ["Digital Forensics Investigator", "Analyze compromised devices to trace cybercrime evidence."]
    ],
    universities: [
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "240+", competition: "High", badge: "badge-warning" },
      { name: "Ladoke Akintola University of Tech (LAUTECH)", location: "Oyo State", cutoff: "220+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Federal University of Tech, Minna (FUTMINNA)", location: "Niger State", cutoff: "220+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "mass-communication",
    name: "Mass Communication",
    degree: "Bachelor of Science (B.Sc.) Mass Communication",
    faculty: "Faculty of Social Sciences / Arts",
    competition: "High Competition",
    duration: "4 Years Duration",
    cutoff: "210 - 250 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNIZIK, BUK +40",
    tags: ["Lit-in-Eng", "Govt", "CRK/IRS"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview:
      "Mass Communication covers journalism, broadcasting, public relations, advertising, and digital media production for informing and engaging diverse audiences.",
    learn: [
      "Print, Broadcast & Multimedia Journalism",
      "Public Relations & Corporate Communication",
      "Advertising & Brand Storytelling",
      "Media Law & Communication Ethics",
      "Digital Media & Content Strategy"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Literature in English",
      "Government or History",
      "CRK/IRS, Economics, or another Arts/Social Science subject"
    ],
    olevel: [
      "English Language",
      "Literature in English",
      "Mathematics",
      "Government or History",
      "One other relevant subject"
    ],
    careers: [
      ["Broadcast / Digital Journalist", "Report news and produce investigative stories across TV, radio, and web."],
      ["Public Relations Specialist", "Manage brand reputation, press releases, and media relations."],
      ["Advertising & Brand Strategist", "Create persuasive marketing campaigns across media channels."],
      ["Content Producer", "Direct podcasts, video series, and digital media publications."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "Nnamdi Azikiwe University (UNIZIK)", location: "Anambra State", cutoff: "230+", competition: "High", badge: "badge-warning" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "215+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "information-technology",
    name: "Information Technology",
    degree: "Bachelor of Science (B.Sc.) Information Technology",
    faculty: "Faculty of Computing / Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 240 (JAMB)",
    demand: "Very High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "FUTA, UNILAG, FUTO, BUK +15",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English & Math.",
    overview:
      "Information Technology focuses on applying computing infrastructure, cloud administration, enterprise software, and networking to solve organizational challenges.",
    learn: [
      "Enterprise Networking & System Administration",
      "Cloud Computing & Virtualization",
      "Web Technologies & Database Management",
      "IT Project Management & Service Delivery",
      "Information Security & Support Systems"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry, Biology, or Economics"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry or Biology",
      "One other relevant science/social science subject"
    ],
    careers: [
      ["Cloud & Systems Administrator", "Deploy and maintain enterprise servers and cloud infrastructure."],
      ["IT Project Manager", "Coordinate technology rollouts and cross-functional engineering teams."],
      ["Network Engineer", "Design and troubleshoot corporate LAN, WAN, and wireless networks."],
      ["Technical Support Specialist", "Resolve complex software and hardware infrastructure issues."]
    ],
    universities: [
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Federal University of Tech, Owerri (FUTO)", location: "Imo State", cutoff: "220+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "information-systems",
    name: "Information Systems",
    degree: "Bachelor of Science (B.Sc.) Information Systems",
    faculty: "Faculty of Computing / Management",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "FUTA, BUK, ABU +15",
    tags: ["Math", "Physics", "Economics"],
    summary: "5 O'Level Credits incl. English & Math.",
    overview:
      "Information Systems bridges business management and computer technology, focusing on how organizations collect, process, and leverage data for competitive advantage.",
    learn: [
      "Business Process Modelling & ERP Systems",
      "Database Design & Business Intelligence",
      "Systems Analysis & Design",
      "E-Commerce & Digital Transformation",
      "IT Governance & Risk Management"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics or Economics",
      "One other relevant Science or Social Science subject"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics or Economics",
      "Chemistry or Commerce",
      "One other relevant subject"
    ],
    careers: [
      ["Business Systems Analyst", "Translate business needs into functional software specifications."],
      ["ERP Consultant", "Implement enterprise resource planning tools for large organizations."],
      ["Product Manager", "Guide software product roadmaps aligned with user and business goals."],
      ["BI & Data Analyst", "Build executive dashboards and operational reporting pipelines."]
    ],
    universities: [
      { name: "Federal University of Tech, Akure (FUTA)", location: "Ondo State", cutoff: "220+", competition: "Moderate", badge: "badge-info" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "205+", competition: "Moderate", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "computer-engineering",
    name: "Computer Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "High Competition",
    duration: "5 Years Duration",
    cutoff: "230 - 265 (JAMB)",
    demand: "Very High",
    universityCount: "33 accredited Nigerian Universities",
    shortUnis: "UNILAG, ABU, UNN, FUTA +33",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview:
      "Computer Engineering integrates electrical engineering and computer science to design computer hardware, embedded systems, microprocessors, and firmware.",
    learn: [
      "Digital Logic Design & Microprocessors",
      "Embedded Systems & Internet of Things (IoT)",
      "Computer Architecture & Hardware Interfacing",
      "Operating Systems & Low-Level Programming",
      "Telecommunications & Signal Processing"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Further Mathematics or Biology"
    ],
    careers: [
      ["Embedded Systems Engineer", "Develop firmware and hardware for smart devices and IoT products."],
      ["Hardware Design Engineer", "Design circuit boards, processors, and electronic hardware."],
      ["Network & Telecoms Engineer", "Build and optimize communication hardware infrastructure."],
      ["Systems Software Engineer", "Write low-level drivers, operating system tools, and edge software."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "255+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "235+", competition: "High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "240+", competition: "High", badge: "badge-warning" }
    ]
  },
  {
    id: "civil-engineering",
    name: "Civil Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "Moderate-High",
    duration: "5 Years Duration",
    cutoff: "215 - 255 (JAMB)",
    demand: "High",
    universityCount: "43 accredited Nigerian Universities",
    shortUnis: "UNILAG, ABU, UNN, UNIPORT +43",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview:
      "Civil Engineering deals with the design, construction, and maintenance of physical infrastructure including bridges, roads, dams, buildings, and water supply networks.",
    learn: [
      "Structural Analysis & Reinforced Concrete Design",
      "Geotechnical & Foundation Engineering",
      "Transportation & Highway Engineering",
      "Hydraulics & Water Resources Engineering",
      "Surveying & Construction Project Management"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Further Mathematics or Technical Drawing / Biology"
    ],
    careers: [
      ["Structural Engineer", "Design safe load-bearing structures for high-rise buildings and bridges."],
      ["Site / Construction Engineer", "Supervise field execution, materials quality, and safety on construction sites."],
      ["Highway & Transportation Engineer", "Plan and design road networks, drainage, and transit systems."],
      ["Water Resources Engineer", "Design flood control, irrigation, and municipal water systems."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "University of Port Harcourt (UNIPORT)", location: "Rivers State", cutoff: "220+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "chemical-engineering",
    name: "Chemical Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "Moderate-High",
    duration: "5 Years Duration",
    cutoff: "215 - 255 (JAMB)",
    demand: "High",
    universityCount: "27 accredited Nigerian Universities",
    shortUnis: "UNILAG, ABU, UNN, FUTMINNA +23",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math & Chem.",
    overview:
      "Chemical Engineering combines chemistry, physics, and mathematics to transform raw materials into valuable fuels, pharmaceuticals, foods, plastics, and industrial chemicals.",
    learn: [
      "Chemical Reaction Engineering & Thermodynamics",
      "Fluid Flow & Mass Transfer Operations",
      "Process Design, Simulation & Control",
      "Industrial Safety & Environmental Engineering",
      "Polymer & Petrochemical Processing"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology or Further Mathematics"
    ],
    careers: [
      ["Process Engineer", "Optimize industrial manufacturing plants for yield, cost, and safety."],
      ["Refinery & Petrochemical Engineer", "Manage refining and chemical conversion processes in energy firms."],
      ["Quality Assurance & HSE Engineer", "Ensure product compliance and industrial health/safety standards."],
      ["FMCG Production Manager", "Oversee large-scale food, beverage, and consumer goods production."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Federal University of Tech, Minna (FUTMINNA)", location: "Niger State", cutoff: "215+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "petrochemical-engineering",
    name: "Petrochemical Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    competition: "Moderate-High",
    duration: "5 Years Duration",
    cutoff: "215 - 250 (JAMB)",
    demand: "High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UNILAG, ATBU, FUPRE, UNIUYO +30",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English & Chem.",
    overview:
      "Petrochemical Engineering focuses on the extraction, refining, and chemical processing of crude oil and natural gas into fuels, lubricants, polymers, and industrial feedstocks.",
    learn: [
      "Petroleum Refining & Gas Processing",
      "Petrochemical Reaction & Catalysis",
      "Pipeline Transport & Reservoir Basics",
      "Process Plant Safety & Environmental Control",
      "Polymer & Industrial Chemical Synthesis"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology or Further Mathematics"
    ],
    careers: [
      ["Petrochemical Process Engineer", "Design and supervise refining and gas-to-liquids production units."],
      ["Production & Operations Engineer", "Manage upstream and downstream oil and gas processing facilities."],
      ["Energy & Safety Consultant", "Audit plant safety, emissions, and regulatory compliance."],
      ["Materials & Polymer Specialist", "Develop plastics, resins, and synthetic industrial materials."]
    ],
    universities: [
      { name: "Federal University of Petroleum Resources (FUPRE)", location: "Delta State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Abubakar Tafawa Balewa University (ATBU)", location: "Bauchi State", cutoff: "215+", competition: "Moderate", badge: "badge-info" },
      { name: "University of Uyo (UNIUYO)", location: "Akwa Ibom State", cutoff: "215+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    degree: "Doctor of Pharmacy (Pharm.D.) / B.Pharm.",
    faculty: "Faculty of Pharmaceutical Sciences",
    competition: "Very High Competition",
    duration: "5 - 6 Years Duration",
    cutoff: "250 - 285 (JAMB)",
    demand: "Very High",
    universityCount: "38+ accredited Nigerian Universities",
    shortUnis: "ABU, BUK, UNILAG, UNN, FUHSA +38",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Chem & Bio.",
    overview:
      "Pharmacy is the clinical health science linking medical science with chemistry, covering the discovery, production, safe disposal, and effective clinical use of medications.",
    learn: [
      "Pharmacology & Clinical Therapeutics",
      "Pharmaceutics & Drug Formulation",
      "Pharmaceutical Chemistry & Analysis",
      "Pharmacognosy & Natural Products",
      "Hospital & Community Pharmacy Practice"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Clinical / Hospital Pharmacist", "Advise physicians and patients on safe drug dosing and interactions."],
      ["Community Pharmacist", "Manage retail pharmacies and provide primary healthcare counseling."],
      ["Pharmaceutical Manufacturing Scientist", "Formulate and test medicines in pharmaceutical plants."],
      ["Regulatory Affairs Specialist", "Ensure drug compliance with NAFDAC and international standards."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "265+", competition: "Very High", badge: "badge-warning" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "255+", competition: "Very High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "255+", competition: "Very High", badge: "badge-warning" }
    ]
  },
  {
    id: "medical-laboratory-science",
    name: "Medical Laboratory Science",
    degree: "Bachelor of Medical Laboratory Science (B.MLS.)",
    faculty: "Faculty of Allied Health Sciences",
    competition: "High Competition",
    duration: "5 Years Duration",
    cutoff: "230 - 265 (JAMB)",
    demand: "Very High",
    universityCount: "41+ accredited Nigerian Universities",
    shortUnis: "UNILAG, ATBU, ABU, UNN, FUHSA +41",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Chem & Bio.",
    overview:
      "Medical Laboratory Science focuses on analyzing blood, tissues, and bodily fluids using advanced diagnostic instruments to detect, diagnose, and monitor diseases.",
    learn: [
      "Clinical Chemistry & Chemical Pathology",
      "Medical Microbiology & Parasitology",
      "Hematology & Blood Transfusion Science",
      "Histopathology & Cytopathology",
      "Molecular Diagnostics & Lab Quality Management"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Medical Laboratory Scientist", "Perform diagnostic laboratory tests in hospitals and diagnostic centers."],
      ["Molecular Diagnostics Specialist", "Conduct PCR, genetic, and infectious disease testing."],
      ["Blood Bank & Transfusion Officer", "Manage blood screening, typing, and safe transfusion protocols."],
      ["Biomedical Research Scientist", "Support clinical trials and disease surveillance laboratories."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "245+", competition: "High", badge: "badge-warning" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "235+", competition: "High", badge: "badge-warning" }
    ]
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    degree: "Doctor of Physiotherapy (DPT) / B.MR.",
    faculty: "Faculty of Allied Health Sciences",
    competition: "High Competition",
    duration: "5 - 6 Years Duration",
    cutoff: "230 - 265 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, BUK, UNIMAID +20",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Chem & Bio.",
    overview:
      "Physiotherapy is a healthcare profession dedicated to restoring physical movement, strength, and function for patients recovering from injuries, strokes, surgeries, or chronic conditions.",
    learn: [
      "Musculoskeletal & Orthopedic Rehabilitation",
      "Neurological & Cardiopulmonary Physiotherapy",
      "Exercise Physiology & Biomechanics",
      "Electrotherapy & Manual Therapy Techniques",
      "Sports Injury Prevention & Pediatric Rehab"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Clinical Physiotherapist", "Rehabilitate patients in hospitals, neuro-centers, and orthopedic clinics."],
      ["Sports Physiotherapist", "Manage injury recovery and conditioning for athletes and sports clubs."],
      ["Rehabilitation Consultant", "Run private physiotherapy practices and ergonomic wellness programs."],
      ["Pediatric & Geriatric Rehab Specialist", "Support mobility and developmental care across age groups."]
    ],
    universities: [
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "250+", competition: "High", badge: "badge-warning" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" }
    ]
  },
  {
    id: "public-health",
    name: "Public Health",
    degree: "Bachelor of Science (B.Sc.) Public Health",
    faculty: "Faculty of Allied Health / Medical Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 245 (JAMB)",
    demand: "High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UNILAG, FUTO, ABU, UNN, FUHSA +25",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Chem & Bio.",
    overview:
      "Public Health focuses on protecting and improving the health of communities through disease prevention, epidemiology, health policy, sanitation, and health education.",
    learn: [
      "Epidemiology & Biostatistics",
      "Environmental & Occupational Health",
      "Health Policy, Planning & Management",
      "Communicable & Non-Communicable Disease Control",
      "Community Health Promotion & Nutrition"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Chemistry",
      "Physics or Mathematics"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Biology",
      "Chemistry",
      "Physics"
    ],
    careers: [
      ["Epidemiologist / Disease Surveillance Officer", "Track and control infectious disease outbreaks with health ministries and NGOs."],
      ["Public Health Program Manager", "Lead maternal health, immunization, and sanitation initiatives."],
      ["Health & Safety (HSE) Specialist", "Enforce workplace and environmental health standards in industry."],
      ["Health Policy Analyst", "Evaluate healthcare access and design public health interventions."]
    ],
    universities: [
      { name: "Federal University of Tech, Owerri (FUTO)", location: "Imo State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Federal University of Health Sciences, Azare (FUHSA)", location: "Bauchi State", cutoff: "215+", competition: "Moderate-High", badge: "badge-info" },
      { name: "University of Calabar (UNICAL)", location: "Cross River State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "human-anatomy",
    name: "Human Anatomy",
    degree: "Bachelor of Science (B.Sc.) Human Anatomy",
    faculty: "Faculty of Basic Medical Sciences",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "Moderate-High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNILAG, ABU, UNN, FUHSA, UNIMAID +35",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Chem & Bio.",
    overview:
      "Human Anatomy is the scientific study of the structural organization of the human body, from microscopic tissues and embryology to gross organ systems.",
    learn: [
      "Gross Human Anatomy & Dissection",
      "Histology & Microscopic Tissue Biology",
      "Human Embryology & Developmental Biology",
      "Neuroanatomy & Forensic Anthropology",
      "Biomedical Research & Laboratory Techniques"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Physics",
      "Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology"
    ],
    careers: [
      ["Biomedical Researcher", "Conduct anatomical, cellular, and clinical research in medical institutes."],
      ["Forensic Anthropologist / Mortuary Scientist", "Assist legal and medical investigations with human tissue and skeletal analysis."],
      ["Anatomy Lecturer / Academic", "Teach basic medical sciences in universities and health colleges."],
      ["Medical Sales & Clinical Specialist", "Represent surgical, diagnostic, and medical device companies."]
    ],
    universities: [
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "210+", competition: "Moderate", badge: "badge-info" },
      { name: "University of Maiduguri (UNIMAID)", location: "Borno State", cutoff: "200+", competition: "Moderate", badge: "badge-info" },
      { name: "Federal University of Health Sciences, Azare (FUHSA)", location: "Bauchi State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "actuarial-science",
    name: "Actuarial Science",
    degree: "B.Sc. Actuarial Science",
    faculty: "Faculty of Management / Sciences",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "200 - 240 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNIBEN, JOS +8",
    tags: ["Math", "Economics", "Stats"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview:
      "Uses probability, statistics, finance and mathematical modelling to measure financial risk, especially in insurance, pensions, banking and investment.",
    learn: [
      "Probability and statistics",
      "Financial mathematics",
      "Risk modelling",
      "Insurance and pension principles",
      "Data analysis and programming"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Economics",
      "One other relevant subject (Financial Accounting / Geography / Government)"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Two other relevant subjects (Further Math / Accounting / Commerce)"
    ],
    careers: [
      ["Actuarial Analyst", "Model future financial risk and estimate insurance/pension costs."],
      ["Risk Analyst", "Measure and monitor financial or operational risks in banks."],
      ["Insurance Analyst", "Support pricing, reserving and product analysis."],
      ["Pension Analyst", "Analyse pension liabilities and long-term financial projections."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" },
      { name: "University of Benin (UNIBEN)", location: "Edo State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "statistics",
    name: "Statistics",
    degree: "B.Sc. Statistics",
    faculty: "Faculty of Sciences",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "High",
    universityCount: "45+ accredited Nigerian Universities",
    shortUnis: "ABU, BUK, UI, UNILAG +40",
    tags: ["Math", "Physics", "Economics"],
    summary: "5 O'Level Credits incl. English & Mathematics.",
    overview:
      "Statistics develops methods for collecting, analysing and interpreting data to support evidence-based decisions in business, health, government, research and technology.",
    learn: [
      "Probability and statistical inference",
      "Regression and experimental design",
      "Survey sampling",
      "Time-series analysis",
      "Statistical computing and data visualisation"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Physics or Economics",
      "Chemistry, Biology, or Geography"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Physics or Chemistry",
      "Economics or Biology",
      "One other relevant subject"
    ],
    careers: [
      ["Data Analyst", "Turn datasets into useful reports and business insights."],
      ["Statistician", "Design studies and analyse data using statistical methods."],
      ["Research Analyst", "Support research with sampling, measurement and analysis."],
      ["Quantitative Risk Analyst", "Use quantitative evidence to estimate financial uncertainty."]
    ],
    universities: [
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "220+", competition: "Moderate", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "200+", competition: "Moderate", badge: "badge-info" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "200+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "industrial-chemistry",
    name: "Industrial Chemistry",
    degree: "B.Sc. Industrial Chemistry",
    faculty: "Faculty of Sciences",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "Moderate-High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "ABU, BUK, UNIBEN, UNILORIN +35",
    tags: ["Chemistry", "Math", "Physics"],
    summary: "5 O'Level Credits incl. English, Math & Chemistry.",
    overview:
      "Applies chemical knowledge to industrial materials, production, quality control and the development of products used in manufacturing.",
    learn: [
      "Analytical and physical chemistry",
      "Industrial chemical processes",
      "Quality assurance and laboratory methods",
      "Materials and product testing",
      "Environmental and process safety"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Chemistry",
      "Mathematics",
      "Physics or Biology"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Chemistry",
      "Physics",
      "Biology"
    ],
    careers: [
      ["Quality Control Analyst", "Test raw materials and finished products against specifications."],
      ["Industrial Chemist", "Support chemical production and process improvement."],
      ["Laboratory Analyst", "Perform chemical tests and document results."],
      ["Product Development Assistant", "Help formulate and evaluate new materials or products."]
    ],
    universities: [
      { name: "University of Ilorin (UNILORIN)", location: "Kwara State", cutoff: "215+", competition: "Moderate", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "200+", competition: "Moderate", badge: "badge-info" },
      { name: "University of Benin (UNIBEN)", location: "Edo State", cutoff: "205+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "biochemistry",
    name: "Biochemistry",
    degree: "B.Sc. Biochemistry",
    faculty: "Faculty of Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 240 (JAMB)",
    demand: "High",
    universityCount: "55+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, ABU, UNN, UNILORIN +50",
    tags: ["Biology", "Chemistry", "Physics"],
    summary: "5 O'Level Credits incl. English, Bio & Chemistry.",
    overview:
      "Biochemistry explores the chemical processes and molecular interactions within living organisms, forming the foundation for biotechnology, medicine, and nutrition.",
    learn: [
      "Enzymology & Metabolic Pathways",
      "Molecular Biology & Genetics",
      "Nutritional & Clinical Biochemistry",
      "Toxicology & Pharmacological Biochemistry",
      "Biochemical Instrumentation & Lab Analysis"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Chemistry",
      "Physics or Mathematics"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Biology",
      "Chemistry",
      "Physics"
    ],
    careers: [
      ["Clinical / Diagnostic Biochemist", "Analyze metabolic and biochemical markers in medical laboratories."],
      ["Food & Beverage Quality Analyst", "Ensure nutritional and safety standards in food manufacturing."],
      ["Biotechnology Research Associate", "Work on genetic engineering, vaccines, and drug discovery."],
      ["Pharmaceutical Sales & Medical Rep", "Provide scientific product education to healthcare providers."]
    ],
    universities: [
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" },
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "235+", competition: "Moderate-High", badge: "badge-info" },
      { name: "University of Ilorin (UNILORIN)", location: "Kwara State", cutoff: "215+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "microbiology",
    name: "Microbiology",
    degree: "B.Sc. Microbiology",
    faculty: "Faculty of Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "55+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, ABU, UNN, BUK +50",
    tags: ["Biology", "Chemistry", "Physics"],
    summary: "5 O'Level Credits incl. English, Bio & Chemistry.",
    overview:
      "Microbiology studies microscopic organisms—bacteria, viruses, fungi, and protozoa—and their roles in infectious disease, pharmaceuticals, agriculture, and industrial fermentation.",
    learn: [
      "Bacteriology, Virology & Mycology",
      "Immunology & Pathogenic Microbiology",
      "Industrial & Food Microbiology",
      "Environmental & Soil Microbiology",
      "Microbial Genetics & Sterilization Techniques"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Biology",
      "Chemistry",
      "Physics or Mathematics"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Biology",
      "Chemistry",
      "Physics"
    ],
    careers: [
      ["Quality Assurance Microbiologist", "Monitor microbial safety in pharmaceutical, water, and food plants."],
      ["Clinical / Diagnostic Microbiologist", "Identify infectious pathogens and antibiotic susceptibility in labs."],
      ["Public Health & Water Quality Analyst", "Test municipal water and environmental samples for contamination."],
      ["Industrial Fermentation Specialist", "Optimize microbial processes in brewing, dairy, and biotech firms."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "230+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Bayero University Kano (BUK)", location: "Kano State", cutoff: "205+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "business-administration",
    name: "Business Administration",
    degree: "B.Sc. Business Administration",
    faculty: "Faculty of Management Sciences",
    competition: "Moderate-High",
    duration: "4 Years Duration",
    cutoff: "200 - 245 (JAMB)",
    demand: "High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNIBEN, ABU, UNN, BUK +55",
    tags: ["Math", "Economics", "Commerce/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview:
      "Business Administration prepares students to lead organizations, manage operations, formulate marketing strategies, and oversee human and financial resources.",
    learn: [
      "Principles of Management & Organizational Behavior",
      "Marketing Strategy & Consumer Behavior",
      "Human Resource Management",
      "Operations & Supply Chain Management",
      "Entrepreneurship & Strategic Planning"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Economics",
      "Commerce, Government, or Financial Accounting"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Commerce or Government",
      "One other relevant subject"
    ],
    careers: [
      ["Operations Manager", "Streamline daily business workflows, logistics, and team productivity."],
      ["Human Resources (HR) Manager", "Lead talent recruitment, training, and employee relations."],
      ["Business Development Executive", "Identify growth partnerships, new markets, and revenue streams."],
      ["Management Consultant", "Advise companies on organizational restructuring and efficiency."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "240+", competition: "High", badge: "badge-warning" },
      { name: "University of Benin (UNIBEN)", location: "Edo State", cutoff: "215+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "205+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "banking-and-finance",
    name: "Banking and Finance",
    degree: "B.Sc. Banking and Finance",
    faculty: "Faculty of Management Sciences",
    competition: "Moderate",
    duration: "4 Years Duration",
    cutoff: "195 - 240 (JAMB)",
    demand: "High",
    universityCount: "45+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNN, UNIBEN, OAU +40",
    tags: ["Math", "Economics", "Accounting"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview:
      "Banking and Finance focuses on financial institutions, capital markets, corporate finance, credit analysis, and investment portfolio management.",
    learn: [
      "Corporate Finance & Capital Budgeting",
      "Money, Banking & Financial Institutions",
      "Investment Analysis & Portfolio Management",
      "Credit Administration & Risk Management",
      "International Finance & Fintech Ecosystems"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Economics",
      "Financial Accounting, Commerce, or Government"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Financial Accounting or Commerce",
      "One other relevant subject"
    ],
    careers: [
      ["Commercial / Retail Banker", "Manage corporate accounts, credit facilities, and banking operations."],
      ["Investment & Portfolio Analyst", "Evaluate equities, bonds, and asset allocation strategies."],
      ["Credit Risk Analyst", "Assess borrower creditworthiness and loan portfolio risk."],
      ["Corporate Treasury Officer", "Manage corporate liquidity, cash flow, and foreign exchange."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "235+", competition: "High", badge: "badge-warning" },
      { name: "University of Nigeria, Nsukka (UNN)", location: "Enugu State", cutoff: "215+", competition: "Moderate", badge: "badge-info" },
      { name: "University of Benin (UNIBEN)", location: "Edo State", cutoff: "210+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "estate-management",
    name: "Estate Management",
    degree: "B.Sc. Estate Management",
    faculty: "Faculty of Environmental Sciences",
    competition: "Moderate",
    duration: "5 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "Moderate-High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, FUTA, ATBU, UNN +20",
    tags: ["Math", "Economics", "Geography"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview:
      "Estate Management covers property valuation, real estate development, land administration, facility management, and property investment appraisal.",
    learn: [
      "Property Valuation & Appraisal",
      "Real Estate Development & Finance",
      "Land Law & Property Taxation",
      "Facility & Property Maintenance Management",
      "Urban Land Economics & Feasibility Studies"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Mathematics",
      "Economics",
      "Geography, Physics, or Chemistry"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Economics",
      "Geography or Physics",
      "Chemistry or Biology / Technical Drawing"
    ],
    careers: [
      ["Estate Surveyor & Valuer", "Determine market values of residential, commercial, and industrial properties."],
      ["Real Estate Development Manager", "Coordinate land acquisition, financing, and housing developments."],
      ["Facility Manager", "Oversee maintenance, security, and operations of commercial complexes."],
      ["Property Investment Advisor", "Guide real estate funds and investors on high-yield property assets."]
    ],
    universities: [
      { name: "University of Lagos (UNILAG)", location: "Lagos State", cutoff: "225+", competition: "Moderate-High", badge: "badge-info" },
      { name: "Obafemi Awolowo University (OAU)", location: "Osun State", cutoff: "215+", competition: "Moderate", badge: "badge-info" },
      { name: "Abubakar Tafawa Balewa University (ATBU)", location: "Bauchi State", cutoff: "195+", competition: "Moderate", badge: "badge-info" }
    ]
  },
  {
    id: "agriculture",
    name: "Agriculture (Agronomy & Agribusiness)",
    degree: "B.Agriculture (B.Agric.)",
    faculty: "Faculty of Agriculture",
    competition: "Low-Moderate",
    duration: "5 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "ABU, UI, FUNAAB, MOUAU, ATBU +45",
    tags: ["Biology/Agric", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Chem & Bio/Agric.",
    overview:
      "Agriculture equips students with scientific crop production, animal husbandry, soil management, and modern agribusiness skills to drive food security and agro-industrial value chains.",
    learn: [
      "Crop Science, Agronomy & Plant Breeding",
      "Animal Science & Livestock Production",
      "Soil Science & Environmental Sustainability",
      "Agricultural Economics & Farm Management",
      "Post-Harvest Technology & Agro-Processing"
    ],
    jamb: [
      "Use of English (Compulsory)",
      "Chemistry",
      "Biology or Agricultural Science",
      "Physics or Mathematics"
    ],
    olevel: [
      "English Language",
      "Mathematics",
      "Chemistry",
      "Biology or Agricultural Science",
      "Physics or Economics"
    ],
    careers: [
      ["Agribusiness & Farm Manager", "Manage large-scale commercial crop and livestock enterprises."],
      ["Agronomist / Soil Consultant", "Advise farms and agro-firms on crop yield, fertilizers, and irrigation."],
      ["Agro-Processing & Supply Chain Officer", "Coordinate commodity sourcing, storage, and food processing."],
      ["Agricultural Extension & Policy Specialist", "Support rural farmers with modern agricultural technologies."]
    ],
    universities: [
      { name: "Federal University of Agriculture, Abeokuta (FUNAAB)", location: "Ogun State", cutoff: "200+", competition: "Moderate", badge: "badge-info" },
      { name: "Ahmadu Bello University (ABU)", location: "Kaduna State", cutoff: "190+", competition: "Moderate", badge: "badge-info" },
      { name: "University of Ibadan (UI)", location: "Oyo State", cutoff: "205+", competition: "Moderate", badge: "badge-info" }
    ]
  }
];

function buildCareerUpCourse(spec) {
  const competition = spec.competition || "Moderate";
  const badgeFor = (comp) => (/high/i.test(comp) && !/moderate/i.test(comp)) ? "badge-warning" : "badge-info";

  return {
    id: spec.id,
    name: spec.name,
    degree: spec.degree,
    faculty: spec.faculty,
    competition,
    duration: spec.duration || "4 Years Duration",
    cutoff: spec.cutoff || "190 - 230 (JAMB)",
    demand: spec.demand || "High",
    universityCount: spec.universityCount || "25+ accredited Nigerian Universities",
    shortUnis: spec.shortUnis,
    tags: spec.tags,
    summary: spec.summary,
    overview: spec.overview,
    learn: spec.learn,
    jamb: ["Use of English (Compulsory)", ...spec.jamb],
    olevel: spec.olevel,
    careers: spec.careers,
    universities: spec.universities.map(([name, location, cutoff, comp]) => ({
      name,
      location,
      cutoff,
      competition: comp || competition,
      badge: badgeFor(comp || competition)
    }))
  };
}

const extraNigerianCourses = [
  // Agriculture & Forestry (8)
  {
    id: "agricultural-economics",
    name: "Agricultural Economics",
    degree: "B.Agriculture (B.Agric.) / B.Sc.",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, FUNAAB, UNN, ABU +30",
    tags: ["Chemistry", "Biology/Agric", "Economics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio/Agric.",
    overview: "Agricultural Economics applies economic principles and quantitative analysis to food production, agricultural markets, farm finance, and rural agribusiness policy in Nigeria.",
    learn: ["Farm Management & Production Economics", "Agricultural Marketing & Price Analysis", "Agribusiness Finance & Rural Credit", "Food Policy & Resource Economics"],
    jamb: ["Chemistry", "Biology or Agricultural Science", "Mathematics or Economics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology or Agricultural Science", "Economics or Physics"],
    careers: [
      ["Agribusiness Analyst", "Evaluate farm profitability, commodity pricing, and agro-value chains."],
      ["Agricultural Credit Officer", "Assess farm loans and agro-enterprise financing for banks and DFIs."],
      ["Food & Commodity Policy Advisor", "Support food security and trade programs for NGOs and ministries."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "195+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "195+", "Moderate"]
    ]
  },
  {
    id: "agricultural-extension",
    name: "Agricultural Extension",
    degree: "B.Agriculture (B.Agric.)",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate-High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "FUNAAB, ABU, UNN, UNILORIN +25",
    tags: ["Chemistry", "Biology/Agric", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio/Agric.",
    overview: "Agricultural Extension equips graduates to transfer modern farming innovations, climate-smart practices, and cooperative management skills to rural farming communities.",
    learn: ["Rural Sociology & Community Development", "Extension Teaching & Communication Methods", "Adoption of Agricultural Innovations", "Cooperative & Agribusiness Management"],
    jamb: ["Chemistry", "Biology or Agricultural Science", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology or Agricultural Science", "Economics or Geography"],
    careers: [
      ["Agricultural Extension Officer", "Train farmers on improved seeds, irrigation, and modern techniques."],
      ["Rural Development Specialist", "Coordinate NGO and donor-funded livelihood projects."],
      ["Agro-Input Field Coordinator", "Lead farmer demonstrations for seed and fertilizer companies."]
    ],
    universities: [
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "190+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "190+", "Moderate"]
    ]
  },
  {
    id: "animal-science",
    name: "Animal Science",
    degree: "B.Agriculture (B.Agric.) / B.Sc.",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, ABU, FUNAAB +35",
    tags: ["Biology/Agric", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio/Agric.",
    overview: "Animal Science focuses on livestock genetics, animal nutrition, dairy and poultry production, and sustainable meat and egg value chains.",
    learn: ["Animal Nutrition & Feed Formulation", "Livestock Genetics & Breeding", "Poultry, Dairy & Ruminant Production", "Animal Health & Pasture Management"],
    jamb: ["Chemistry", "Biology or Agricultural Science", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology or Agricultural Science", "Physics"],
    careers: [
      ["Livestock Production Manager", "Manage commercial poultry, cattle, fishery, or piggery farms."],
      ["Animal Nutritionist", "Formulate cost-effective livestock feeds for agro-feed mills."],
      ["Livestock Breeding Specialist", "Improve herd productivity and disease resistance."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "200+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "190+", "Moderate"]
    ]
  },
  {
    id: "crop-science",
    name: "Crop Science",
    degree: "B.Agriculture (B.Agric.)",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNN, UI, ABU, FUNAAB +30",
    tags: ["Chemistry", "Biology/Agric", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio/Agric.",
    overview: "Crop Science studies plant breeding, crop physiology, pest management, and high-yield cultivation of Nigeria's staple and export crops.",
    learn: ["Crop Production & Agronomy", "Plant Breeding & Seed Technology", "Integrated Pest & Disease Management", "Post-Harvest Storage & Weed Science"],
    jamb: ["Chemistry", "Biology or Agricultural Science", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology or Agricultural Science", "Physics or Economics"],
    careers: [
      ["Agronomist", "Optimize crop yields and soil fertility for commercial farms."],
      ["Seed Production Specialist", "Develop and certify drought-tolerant, high-yield crop varieties."],
      ["Crop Protection Advisor", "Manage pest control and sustainable farming compliance."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "190+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "fisheries-aquaculture",
    name: "Fisheries and Aquaculture",
    degree: "B.Fisheries / B.Sc.",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, FUNAAB, LASU +25",
    tags: ["Biology/Agric", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Fisheries and Aquaculture covers fish breeding, hatchery management, aquatic ecology, fish feed formulation, and commercial aquaculture entrepreneurship.",
    learn: ["Fish Biology & Aquatic Ecology", "Hatchery & Fingerling Production", "Fish Nutrition & Water Quality Management", "Fish Processing & Aquaculture Business"],
    jamb: ["Biology or Agricultural Science", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology or Agricultural Science", "Chemistry", "Physics or Economics"],
    careers: [
      ["Aquaculture Farm Manager", "Run commercial catfish, tilapia, and hatchery operations."],
      ["Fisheries Conservation Officer", "Monitor sustainable inland and marine fish resources."],
      ["Fish Feed & Processing Entrepreneur", "Produce commercial floating feeds and smoked/frozen fish products."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "185+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "195+", "Moderate"]
    ]
  },
  {
    id: "food-science-technology",
    name: "Food Science and Technology",
    degree: "B.Sc. / B.Tech. Food Science & Tech",
    faculty: "Faculty of Agriculture / Engineering",
    duration: "5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "FUTA, FUTO, UNN, FUNAAB +30",
    tags: ["Chemistry", "Biology", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio.",
    overview: "Food Science and Technology applies chemistry, microbiology, and engineering to process, preserve, package, and ensure the safety of nutritious foods and beverages.",
    learn: ["Food Chemistry & Food Microbiology", "Food Processing & Preservation Engineering", "Quality Assurance & NAFDAC Compliance", "Product Development & Packaging Tech"],
    jamb: ["Chemistry", "Mathematics or Physics", "Biology or Agricultural Science"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology", "Physics"],
    careers: [
      ["Food Quality Assurance Manager", "Maintain food safety and HACCP standards in FMCG factories."],
      ["Product Development Scientist", "Create new beverages, snacks, and fortified food products."],
      ["Regulatory Compliance Officer", "Work with NAFDAC and SON on food testing and certification."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "215+", "Moderate-High"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "210+", "Moderate-High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "210+", "Moderate"]
    ]
  },
  {
    id: "forestry-wildlife",
    name: "Forestry and Wildlife Management",
    degree: "B.Forestry / B.Sc.",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UI, FUNAAB, UNIBEN, FUTA +20",
    tags: ["Biology/Agric", "Chemistry", "Physics/Geography"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Forestry and Wildlife Management trains conservationists in sustainable timber management, biodiversity protection, national park ecology, and carbon-sink forestry.",
    learn: ["Silviculture & Forest Mensuration", "Wildlife Ecology & Park Management", "Wood Science & Agroforestry", "Biodiversity Conservation & GIS Mapping"],
    jamb: ["Biology or Agricultural Science", "Chemistry", "Physics, Mathematics, or Geography"],
    olevel: ["English Language", "Mathematics", "Biology or Agricultural Science", "Chemistry", "Physics or Geography"],
    careers: [
      ["Forestry & Conservation Officer", "Manage forest reserves and anti-deforestation initiatives."],
      ["Wildlife & Ecotourism Manager", "Coordinate national park conservation and eco-tourism."],
      ["Environmental & Carbon Consultant", "Lead reforestation and climate-mitigation projects."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "185+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "190+", "Moderate"]
    ]
  },
  {
    id: "soil-science",
    name: "Soil Science",
    degree: "B.Agriculture (B.Agric.) / B.Sc.",
    faculty: "Faculty of Agriculture",
    duration: "5 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate-High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UNN, ABU, FUNAAB, UNIUYO +25",
    tags: ["Chemistry", "Biology/Agric", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Bio.",
    overview: "Soil Science examines soil fertility, land classification, fertilizer chemistry, erosion control, and soil remediation for productive agriculture and civil land-use planning.",
    learn: ["Soil Fertility & Plant Nutrition", "Soil Physics, Chemistry & Microbiology", "Land Evaluation & GIS Soil Mapping", "Soil Conservation & Environmental Remediation"],
    jamb: ["Chemistry", "Biology or Agricultural Science", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Biology or Agricultural Science", "Physics or Geography"],
    careers: [
      ["Soil Fertility Specialist", "Advise commercial farms on fertilizer blends and irrigation."],
      ["Land Reclamation & EIA Consultant", "Restore degraded soils in mining and oil-producing areas."],
      ["GIS Land-Use Analyst", "Map soil suitability for agricultural and infrastructure projects."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "190+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"],
      ["University of Uyo (UNIUYO)", "Akwa Ibom State", "185+", "Moderate"]
    ]
  },

  // Arts & Humanities (17)
  {
    id: "arabic-studies",
    name: "Arabic Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "BUK, UI, UNILORIN, ABU +20",
    tags: ["Arabic", "Lit-in-Eng", "History/IRS"],
    summary: "5 O'Level Credits incl. English & Arabic.",
    overview: "Arabic Studies explores classical and modern Arabic language, literature, translation, and West African Arabic manuscript heritage.",
    learn: ["Arabic Grammar & Syntax", "Classical & Modern Arabic Literature", "Arabic-English Translation", "West African Ajami & Manuscript Studies"],
    jamb: ["Arabic", "Islamic Religious Studies or History", "Literature in English or Government"],
    olevel: ["English Language", "Arabic", "Islamic Studies or History", "Mathematics (Pass/Credit per school)", "One other Arts subject"],
    careers: [
      ["Arabic Translator & Interpreter", "Translate diplomatic, legal, and media documents."],
      ["Diplomatic & Foreign Service Officer", "Work with international missions and cultural bodies."],
      ["Educator & Academic Researcher", "Teach Arabic language and manuscript history."]
    ],
    universities: [
      ["Bayero University Kano (BUK)", "Kano State", "190+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "195+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"]
    ]
  },
  {
    id: "archaeology",
    name: "Archaeology",
    degree: "Bachelor of Arts (B.A.) / B.Sc.",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "UI, UNN, ABU +7",
    tags: ["History", "Geography", "Lit-in-Eng/Govt"],
    summary: "5 O'Level Credits incl. English & History/Geo.",
    overview: "Archaeology investigates Nigeria's rich ancient civilizations—such as Nok, Igbo-Ukwu, Ife, and Benin—through excavation, artifact analysis, and heritage preservation.",
    learn: ["Field Excavation & Surveying Methods", "West African Prehistory & Civilizations", "Artifact Conservation & Museum Studies", "Cultural Heritage Law & Tourism"],
    jamb: ["History or Government", "Geography or Economics", "Literature in English or CRK/IRS"],
    olevel: ["English Language", "History or Government", "Geography", "Mathematics (Pass/Credit)", "One other Arts or Science subject"],
    careers: [
      ["Field Archaeologist", "Conduct heritage impact assessments before major construction."],
      ["Museum Curator", "Preserve and exhibit historical artifacts for national museums."],
      ["Cultural Heritage Consultant", "Work with UNESCO and tourism boards on site preservation."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "190+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "185+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "christian-religious-studies",
    name: "Christian Religious Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, UNN, UNILORIN +35",
    tags: ["CRK", "Lit-in-Eng", "History/Govt"],
    summary: "5 O'Level Credits incl. English & CRK.",
    overview: "Christian Religious Studies examines biblical texts, theology, ethics, interfaith dialogue, and the role of religion in Nigerian society.",
    learn: ["Old & New Testament Exegesis", "Church History in Africa", "Christian Ethics & Social Justice", "Comparative Religion & Interfaith Dialogue"],
    jamb: ["Christian Religious Knowledge (CRK)", "Literature in English or History", "Government or Yoruba/Igbo"],
    olevel: ["English Language", "Christian Religious Studies", "Literature in English or History", "Government or Economics", "Mathematics (Pass/Credit)"],
    careers: [
      ["Educator / Lecturer", "Teach religious and moral education in schools and seminaries."],
      ["Chaplain / Community Counselor", "Provide pastoral and ethical guidance in institutions."],
      ["NGO & Faith-Based Coordinator", "Lead humanitarian and interfaith community initiatives."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "190+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "190+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "190+", "Moderate"]
    ]
  },
  {
    id: "creative-arts",
    name: "Creative Arts",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "Moderate-High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNIPORT, UNIBEN, UNN +16",
    tags: ["Lit-in-Eng", "Fine Arts", "History/Govt"],
    summary: "5 O'Level Credits incl. English & Arts subjects.",
    overview: "Creative Arts blends visual arts, music, theatre, and digital design to prepare multidisciplinary creators for Nigeria's thriving entertainment and creative economy.",
    learn: ["Visual Design & Studio Art", "Stagecraft, Drama & Film Production", "Music Composition & Sound Design", "Creative Entrepreneurship & Media Curation"],
    jamb: ["Literature in English", "Fine Arts or Music", "Government, History, or CRK/IRS"],
    olevel: ["English Language", "Literature in English or Fine Arts", "History or Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Creative Director", "Lead visual branding, advertising, and multimedia productions."],
      ["Film & Stage Producer", "Direct Nollywood, theatre, and digital entertainment projects."],
      ["Art & Exhibition Curator", "Manage galleries, cultural festivals, and creative spaces."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "220+", "Moderate-High"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "195+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "195+", "Moderate"]
    ]
  },
  {
    id: "english-literary-studies",
    name: "English and Literary Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "190 - 235 (JAMB)",
    demand: "High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, UNN, ABU +55",
    tags: ["Lit-in-Eng", "Govt/History", "CRK/IRS"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview: "English and Literary Studies develops advanced writing, critical analysis, linguistics, and mastery of African and world literature for media, publishing, and corporate communication.",
    learn: ["African, British & World Literature", "Advanced English Syntax & Phonology", "Creative Writing & Literary Criticism", "Editorial Publishing & Discourse Analysis"],
    jamb: ["Literature in English", "Government or History", "CRK/IRS, Economics, or French"],
    olevel: ["English Language", "Literature in English", "History or Government", "Mathematics (Pass/Credit)", "One other Arts/Social Science subject"],
    careers: [
      ["Editor & Content Strategist", "Edit books, digital publications, and corporate communications."],
      ["Copywriter & Brand Writer", "Craft persuasive copy for agencies and technology firms."],
      ["Journalist & Academic", "Report stories or teach English and literature."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "225+", "Moderate-High"],
      ["University of Lagos (UNILAG)", "Lagos State", "230+", "High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "fine-applied-arts",
    name: "Fine and Applied Arts",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Moderate-High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "ABU, UNN, OAU, UNIBEN +25",
    tags: ["Fine Arts", "Lit-in-Eng", "History/Govt"],
    summary: "5 O'Level Credits incl. English & Fine Arts.",
    overview: "Fine and Applied Arts covers painting, sculpture, graphics, textiles, and ceramics, combining studio mastery with modern digital graphic and brand design.",
    learn: ["Drawing, Painting & Sculpture", "Graphic Design & Visual Communication", "Textile, Fashion & Ceramics Design", "Art History & Studio Entrepreneurship"],
    jamb: ["Fine Arts", "Literature in English or History", "Government, Economics, or Chemistry"],
    olevel: ["English Language", "Fine Arts or Technical Drawing", "Literature in English or History", "Mathematics (Pass/Credit)", "One other relevant subject"],
    careers: [
      ["Brand & Graphic Designer", "Design visual identities, UI assets, and packaging."],
      ["Studio Artist & Sculptor", "Create fine art works for collectors, galleries, and public spaces."],
      ["Textile & Product Designer", "Develop apparel patterns and industrial craft products."]
    ],
    universities: [
      ["Ahmadu Bello University (ABU)", "Kaduna State", "190+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "195+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "200+", "Moderate"]
    ]
  },
  {
    id: "french",
    name: "French",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Moderate-High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, ABU, UNN +35",
    tags: ["French", "Lit-in-Eng", "History/Govt"],
    summary: "5 O'Level Credits incl. English & French.",
    overview: "French prepares bilingual graduates fluent in Francophone West African affairs, translation, diplomacy, and international business communication.",
    learn: ["French Phonetics, Grammar & Composition", "Francophone African Literature", "Bilingual Translation & Interpretation", "French Culture & International Diplomacy"],
    jamb: ["French", "Literature in English or History", "Government, CRK/IRS, or Economics"],
    olevel: ["English Language", "French", "Literature in English or History", "Mathematics (Pass/Credit)", "One other Arts/Social Science subject"],
    careers: [
      ["Bilingual Translator & Interpreter", "Support ECOWAS, UN agencies, and multinational firms."],
      ["Foreign Service & Diplomatic Officer", "Work in embassies and regional trade missions."],
      ["French Language Educator", "Teach French in international schools and language institutes."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "210+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "195+", "Moderate"]
    ]
  },
  {
    id: "german",
    name: "German",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, UNN +7",
    tags: ["Lit-in-Eng", "History/Govt", "French/Arts"],
    summary: "5 O'Level Credits incl. English & Arts subjects.",
    overview: "German equips students with proficiency in the German language, European cultural studies, and translation skills for international trade and academic exchange.",
    learn: ["German Grammar & Oral Fluency", "German Literature & Cultural History", "German-English Translation Practice", "Intercultural Business Communication"],
    jamb: ["Literature in English", "History or Government", "French, CRK/IRS, or Economics"],
    olevel: ["English Language", "Literature in English", "History or Government", "Mathematics (Pass/Credit)", "One other Arts or Language subject"],
    careers: [
      ["German Translator / Localization Specialist", "Translate technical, legal, and media materials."],
      ["International Relations & Trade Liaison", "Support German-Nigerian business and NGO partnerships."],
      ["Language Instructor", "Teach German in academies and exchange centers."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "190+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "185+", "Moderate"]
    ]
  },
  {
    id: "history-international-studies",
    name: "History and International Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "190 - 235 (JAMB)",
    demand: "High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNILORIN, LASU +45",
    tags: ["History/Govt", "Lit-in-Eng", "CRK/Econs"],
    summary: "5 O'Level Credits incl. English & History/Govt.",
    overview: "History and International Studies combines African and global historical analysis with diplomacy, foreign policy, and international conflict resolution.",
    learn: ["Nigerian & African Diplomatic History", "International Organizations & Foreign Policy", "Comparative World Revolutions", "Strategic Studies & Conflict Resolution"],
    jamb: ["History or Government", "Literature in English", "Economics, CRK/IRS, or Geography"],
    olevel: ["English Language", "History or Government", "Literature in English or Economics", "Mathematics (Pass/Credit)", "One other Arts/Social Science subject"],
    careers: [
      ["Diplomat / Foreign Affairs Analyst", "Advise on foreign policy, treaties, and regional diplomacy."],
      ["Policy & Intelligence Researcher", "Analyze geopolitical and security trends for think tanks."],
      ["Archivist & Public Historian", "Manage national archives, documentaries, and heritage programs."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "210+", "Moderate-High"],
      ["Lagos State University (LASU)", "Lagos State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "islamic-studies",
    name: "Islamic Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "BUK, ABU, UNILORIN, UI +30",
    tags: ["IRS", "Arabic/History", "Lit-in-Eng/Govt"],
    summary: "5 O'Level Credits incl. English & IRS.",
    overview: "Islamic Studies covers Quranic sciences, Hadith, Islamic jurisprudence, Islamic finance principles, and West African Islamic intellectual history.",
    learn: ["Quranic Exegesis & Hadith Studies", "Principles of Islamic Jurisprudence (Fiqh)", "Islamic Moral Philosophy & Ethics", "Islamic History & Finance Foundations"],
    jamb: ["Islamic Religious Studies (IRS)", "Arabic, History, or Government", "Literature in English or Economics"],
    olevel: ["English Language", "Islamic Religious Studies", "Arabic or History/Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Islamic Studies Educator", "Teach religious studies and ethics in schools and colleges."],
      ["Islamic Finance Advisor", "Support Sharia-compliant banking and takaful products."],
      ["Community & Legal Researcher", "Advise on interfaith dialogue and family mediation."]
    ],
    universities: [
      ["Bayero University Kano (BUK)", "Kano State", "190+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "190+", "Moderate"]
    ]
  },
  {
    id: "linguistics",
    name: "Linguistics",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "185 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNN, UNILORIN +30",
    tags: ["Lit-in-Eng", "Nigerian Lang", "Govt/History"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview: "Linguistics scientifically studies human language structure, phonetics, syntax, sociolinguistics, and computational language processing across Nigerian and global languages.",
    learn: ["Phonetics, Phonology & Morphology", "Syntax & Semantics", "Sociolinguistics & Language Documentation", "Computational Linguistics & Speech Tech"],
    jamb: ["Literature in English or a Nigerian Language", "Government or History", "Economics, French, or CRK/IRS"],
    olevel: ["English Language", "Literature in English or Nigerian Language", "History or Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Computational Linguist / AI Trainer", "Build voice recognition and NLP datasets for African languages."],
      ["Speech & Language Specialist", "Assist with language acquisition and communication disorders."],
      ["Lexicographer & Translator", "Develop dictionaries, curricula, and localized media."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "220+", "Moderate-High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "200+", "Moderate"]
    ]
  },
  {
    id: "music",
    name: "Music",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Moderate-High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNN, OAU, UNILAG, UNIPORT +15",
    tags: ["Music", "Lit-in-Eng", "History/Govt"],
    summary: "5 O'Level Credits incl. English & Arts/Music.",
    overview: "Music combines music theory, composition, instrumental performance, African ethnomusicology, and modern audio production for Nigeria's global music industry.",
    learn: ["Music Theory, Harmony & Composition", "African Ethnomusicology", "Instrumental & Vocal Performance", "Digital Audio Production & Music Business"],
    jamb: ["Music or Literature in English", "History or Government", "CRK/IRS or Fine Arts"],
    olevel: ["English Language", "Music or Literature in English", "History or Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Music Producer & Sound Engineer", "Record, mix, and master Afrobeats and film scores."],
      ["Composer & Performing Artist", "Write original scores for media, orchestras, and live stages."],
      ["Music Educator & Choir Director", "Teach music theory and direct ensembles."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "190+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "195+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "210+", "Moderate"]
    ]
  },
  {
    id: "philosophy",
    name: "Philosophy",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "185 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, UNN, UNIBEN +35",
    tags: ["Govt/History", "Lit-in-Eng", "CRK/Econs"],
    summary: "5 O'Level Credits incl. English & Arts/Social Sci.",
    overview: "Philosophy sharpens formal logic, ethics, epistemology, and critical reasoning—skills highly prized in law, public policy, AI ethics, and executive leadership.",
    learn: ["Symbolic Logic & Critical Thinking", "African & Western Philosophy", "Moral, Political & Legal Philosophy", "Philosophy of Science & Technology Ethics"],
    jamb: ["Government or History", "Literature in English", "Economics, CRK/IRS, or Mathematics"],
    olevel: ["English Language", "Government or History", "Literature in English or Economics", "Mathematics (Pass/Credit)", "One other Arts/Social Science subject"],
    careers: [
      ["Policy & Ethics Consultant", "Guide AI governance, bioethics, and corporate compliance."],
      ["Public Affairs & Media Analyst", "Write critical commentary on governance and society."],
      ["Legal & Management Trainee", "Transition into law, consulting, or civil service leadership."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "220+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "205+", "Moderate"]
    ]
  },
  {
    id: "religious-studies",
    name: "Religious Studies",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, UNILORIN, UNIZIK +30",
    tags: ["CRK/IRS", "History/Govt", "Lit-in-Eng"],
    summary: "5 O'Level Credits incl. English & CRK/IRS.",
    overview: "Religious Studies examines world religions, African traditional religion, ethics, and religion's influence on peacebuilding, culture, and social cohesion.",
    learn: ["African Traditional Religion", "Comparative World Religions", "Sociology & Psychology of Religion", "Peacebuilding & Interfaith Ethics"],
    jamb: ["CRK or IRS", "History or Government", "Literature in English or Economics"],
    olevel: ["English Language", "CRK or IRS", "History or Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Interfaith & Peacebuilding Officer", "Mediate community dialogue for NGOs and public agencies."],
      ["Educator & Researcher", "Teach comparative religion and ethics."],
      ["Social & Community Coordinator", "Lead charitable and youth development programs."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "190+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "185+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "190+", "Moderate"]
    ]
  },
  {
    id: "theatre-performing-arts",
    name: "Theatre and Performing Arts",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "185 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, UNIBEN, ABU, UNILORIN +30",
    tags: ["Lit-in-Eng", "Govt/History", "CRK/Fine Arts"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview: "Theatre and Performing Arts trains actors, screenwriters, directors, and stage managers for theatre, television, and Nigeria's Nollywood film industry.",
    learn: ["Acting, Directing & Choreography", "Playwriting & Screenwriting", "Set, Costume & Lighting Design", "Film Production & Arts Management"],
    jamb: ["Literature in English", "History or Government", "CRK/IRS, Fine Arts, or Economics"],
    olevel: ["English Language", "Literature in English", "History or Government", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Film Director & Actor", "Produce and perform in cinema, streaming, and stage productions."],
      ["Screenwriter & Playwright", "Write scripts for television, film, and radio dramas."],
      ["Stage & Event Production Manager", "Coordinate live concerts, festivals, and broadcast sets."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "200+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "195+", "Moderate"]
    ]
  },
  {
    id: "yoruba",
    name: "Yoruba",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UI, OAU, UNILAG, LASU +16",
    tags: ["Yoruba", "Lit-in-Eng", "History/CRK"],
    summary: "5 O'Level Credits incl. English & Yoruba.",
    overview: "Yoruba studies Yoruba linguistics, oral poetry (Ifa, Oriki), contemporary Yoruba literature, broadcasting, and cultural preservation.",
    learn: ["Yoruba Phonology & Syntax", "Yoruba Oral & Written Literature", "Yoruba Cultural Institutions & Philosophy", "Yoruba Media Broadcasting & Translation"],
    jamb: ["Yoruba", "Literature in English or History", "Government, CRK/IRS, or Economics"],
    olevel: ["English Language", "Yoruba", "Literature in English or History", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Yoruba Broadcaster & Presenter", "Anchor cultural, news, and entertainment shows in Yoruba media."],
      ["Translator & AI Language Annotator", "Localize apps, subtitles, and AI models into Yoruba."],
      ["Language Teacher & Cultural Curator", "Teach Yoruba and curate heritage archives."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "185+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "185+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "190+", "Moderate"]
    ]
  },
  {
    id: "igbo",
    name: "Igbo",
    degree: "Bachelor of Arts (B.A.)",
    faculty: "Faculty of Arts & Humanities",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "UNN, UNIZIK, UNILAG +15",
    tags: ["Igbo", "Lit-in-Eng", "History/CRK"],
    summary: "5 O'Level Credits incl. English & Igbo.",
    overview: "Igbo examines Igbo grammar, oral traditions, modern Igbo prose and drama, media translation, and southeastern Nigerian cultural heritage.",
    learn: ["Igbo Phonetics & Morphology", "Igbo Oral & Contemporary Literature", "Igbo Heritage & Social Institutions", "Translation & Media Communication"],
    jamb: ["Igbo", "Literature in English or History", "Government, CRK, or Economics"],
    olevel: ["English Language", "Igbo", "Literature in English or History", "Mathematics (Pass/Credit)", "One other Arts subject"],
    careers: [
      ["Igbo Media Broadcaster", "Produce radio, TV, and digital content in Igbo."],
      ["Translator & Localization Specialist", "Translate educational, legal, and digital products."],
      ["Educator & Cultural Researcher", "Teach Igbo language and document cultural heritage."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "185+", "Moderate"],
      ["Nnamdi Azikiwe University (UNIZIK)", "Anambra State", "185+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "195+", "Moderate"]
    ]
  },

  // Computing & IT (5)
  {
    id: "artificial-intelligence",
    name: "Artificial Intelligence",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Computing / Sciences",
    duration: "4 Years Duration",
    cutoff: "220 - 265 (JAMB)",
    demand: "Very High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "UNILAG, COVENANT, FUTA, BUK +12",
    tags: ["Math", "Physics", "Chemistry/Comp Sci"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Artificial Intelligence trains specialists in machine learning, deep neural networks, natural language processing, and intelligent autonomous systems.",
    learn: ["Machine Learning & Deep Learning", "Natural Language Processing & Computer Vision", "Linear Algebra, Probability & Optimization", "AI Ethics, Robotics & MLOps"],
    jamb: ["Mathematics", "Physics", "Chemistry or Computer Studies"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Computer Studies"],
    careers: [
      ["Machine Learning Engineer", "Train and deploy predictive and generative AI models."],
      ["AI Research Scientist", "Develop novel algorithms for healthcare, fintech, and agri-tech."],
      ["Computer Vision / NLP Engineer", "Build speech, image, and language automation tools."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "255+", "High"],
      ["Covenant University (CU)", "Ogun State", "220+", "High"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "235+", "High"]
    ]
  },
  {
    id: "data-science",
    name: "Data Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Computing / Sciences",
    duration: "4 Years Duration",
    cutoff: "215 - 255 (JAMB)",
    demand: "Very High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "FUTA, BUK, COVENANT, UNILAG +14",
    tags: ["Math", "Physics", "Chemistry/Economics"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Data Science combines statistical modeling, Python/R programming, and big-data engineering to extract actionable insights across fintech, telecoms, and healthcare.",
    learn: ["Statistical Modeling & Predictive Analytics", "Python, SQL & Big Data Pipelines", "Data Visualization & Business Intelligence", "Applied Machine Learning & Cloud Data"],
    jamb: ["Mathematics", "Physics", "Chemistry, Economics, or Computer Studies"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry or Economics", "Biology or Computer Studies"],
    careers: [
      ["Data Scientist", "Build churn, credit-scoring, and demand-forecasting models."],
      ["Data Engineer", "Architect scalable ETL pipelines and cloud data warehouses."],
      ["Business Intelligence Analyst", "Create executive analytics dashboards for data-driven decisions."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "230+", "High"],
      ["Bayero University Kano (BUK)", "Kano State", "215+", "Moderate-High"],
      ["Covenant University (CU)", "Ogun State", "215+", "High"]
    ]
  },
  {
    id: "digital-media",
    name: "Digital Media & Multimedia Technology",
    degree: "B.Sc. / B.Tech. Multimedia Technology",
    faculty: "Faculty of Computing / Arts",
    duration: "4 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "FUTMINNA, LASU, COVENANT +9",
    tags: ["Math", "Physics/Lit", "Economics/Arts"],
    summary: "5 O'Level Credits incl. English & Mathematics.",
    overview: "Digital Media & Multimedia Technology integrates UI/UX design, 3D animation, interactive web development, and digital storytelling.",
    learn: ["UI/UX & Interaction Design", "2D/3D Animation & Motion Graphics", "Web & Interactive Media Development", "Digital Video, Audio & XR Production"],
    jamb: ["Mathematics", "Physics or Literature in English", "Chemistry, Economics, or Fine Arts"],
    olevel: ["English Language", "Mathematics", "Physics or Fine Arts", "Economics or Chemistry", "One other relevant subject"],
    careers: [
      ["UI/UX Product Designer", "Design intuitive web and mobile apps for tech startups."],
      ["Motion & 3D Animator", "Create visual effects, explainers, and gaming assets."],
      ["Frontend Multimedia Developer", "Build interactive digital experiences and web portals."]
    ],
    universities: [
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "205+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "210+", "Moderate-High"],
      ["Covenant University (CU)", "Ogun State", "205+", "Moderate-High"]
    ]
  },
  {
    id: "management-information-systems",
    name: "Management Information Systems",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management / Computing",
    duration: "4 Years Duration",
    cutoff: "205 - 245 (JAMB)",
    demand: "High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "COVENANT, UNILAG, BUK, ABU +16",
    tags: ["Math", "Economics", "Physics/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Management Information Systems blends enterprise software, database administration, and business strategy to manage corporate technology operations.",
    learn: ["Enterprise Systems & Database Management", "IT Project & Product Management", "Business Analytics & Decision Support", "Cyber Risk & Digital Governance"],
    jamb: ["Mathematics", "Economics", "Physics, Government, or Commerce"],
    olevel: ["English Language", "Mathematics", "Economics", "Physics or Commerce", "One other relevant subject"],
    careers: [
      ["IT Business Analyst", "Bridge business stakeholders and software engineering teams."],
      ["Product Manager", "Define software product strategy and feature roadmaps."],
      ["Enterprise Systems Consultant", "Implement CRM and ERP tools for banks and enterprises."]
    ],
    universities: [
      ["Covenant University (CU)", "Ogun State", "215+", "High"],
      ["University of Lagos (UNILAG)", "Lagos State", "235+", "High"],
      ["Bayero University Kano (BUK)", "Kano State", "205+", "Moderate"]
    ]
  },
  {
    id: "telecommunication-science",
    name: "Telecommunication Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Computing / Sciences",
    duration: "4 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNILORIN, FUTMINNA, FUTA +9",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Telecommunication Science covers wireless networks, 5G communication, fiber-optic transmission, and network security systems.",
    learn: ["Wireless & Mobile Networks (4G/5G)", "Optical Fiber & Satellite Communications", "Network Protocols & Routing", "Telecom Policy & Signal Processing"],
    jamb: ["Mathematics", "Physics", "Chemistry or Biology"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Further Mathematics"],
    careers: [
      ["Telecoms Network Engineer", "Operate cellular, fiber, and ISP backbone infrastructure."],
      ["RF & Wireless Optimization Specialist", "Improve network coverage and data throughput."],
      ["Cloud Networking Analyst", "Manage enterprise SD-WAN and network security."]
    ],
    universities: [
      ["University of Ilorin (UNILORIN)", "Kwara State", "215+", "Moderate-High"],
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "205+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "215+", "Moderate-High"]
    ]
  },

  // Education (12)
  {
    id: "adult-education",
    name: "Adult Education",
    degree: "B.Ed. / B.A. (Ed.) / B.Sc. (Ed.)",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNN, ABU, BUK +30",
    tags: ["Govt/History", "Economics", "Lit-in-Eng"],
    summary: "5 O'Level Credits incl. English & 4 relevant subjects.",
    overview: "Adult Education prepares specialists in lifelong learning, adult literacy, workplace training, and community empowerment programs.",
    learn: ["Adult Learning Psychology", "Community Development & Literacy Programs", "Corporate Training & L&D Design", "Non-Formal Education Policy"],
    jamb: ["Government or History", "Economics or Geography", "Literature in English or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government or History", "Economics", "One other relevant subject"],
    careers: [
      ["Learning & Development (L&D) Specialist", "Design corporate upskilling and staff training programs."],
      ["Community Literacy Coordinator", "Lead adult education initiatives for NGOs and agencies."],
      ["Vocational Program Manager", "Manage youth and adult skills-acquisition centers."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "190+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "185+", "Moderate"]
    ]
  },
  {
    id: "agricultural-science-education",
    name: "Agricultural Science Education",
    degree: "B.Sc. (Ed.) Agricultural Education",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 205 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNN, ABU, FUNAAB, UNIBEN +30",
    tags: ["Biology/Agric", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Agric.",
    overview: "Agricultural Science Education combines practical agronomy and animal science with modern pedagogy to train secondary and vocational agriculture teachers.",
    learn: ["Crop & Animal Production Pedagogy", "School Farm Management", "Educational Psychology & Curriculum Design", "Agribusiness Entrepreneurship Teaching"],
    jamb: ["Biology or Agricultural Science", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Agricultural Science or Biology", "Chemistry", "One other relevant subject"],
    careers: [
      ["Agricultural Science Educator", "Teach agriculture in secondary schools and technical colleges."],
      ["Youth Agribusiness Trainer", "Facilitate practical farm training programs."],
      ["Educational Extension Officer", "Develop agricultural curricula and training manuals."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "185+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "180+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "190+", "Moderate"]
    ]
  },
  {
    id: "biology-education",
    name: "Biology Education",
    degree: "B.Sc. (Ed.) Biology",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNN, ABU, LASU +45",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Biology Education integrates biological sciences with instructional technology and classroom pedagogy to prepare skilled science educators.",
    learn: ["Genetics, Ecology & Cell Biology", "Science Teaching Methodology", "Biology Laboratory Management", "Educational Assessment & EdTech"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Secondary School Biology Teacher", "Prepare students for WAEC, NECO, and JAMB biology."],
      ["Science Curriculum Developer", "Create digital biology labs and STEM learning content."],
      ["Academic Coordinator", "Lead STEM departments in private and public schools."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "195+", "Moderate"]
    ]
  },
  {
    id: "business-education",
    name: "Business Education",
    degree: "B.Sc. (Ed.) / B.Ed. Business Education",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "High",
    universityCount: "45+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNN, UNIBEN, LASU +40",
    tags: ["Economics", "Math", "Accounting/Commerce"],
    summary: "5 O'Level Credits incl. English, Math & Econs.",
    overview: "Business Education merges accounting, office technology, marketing, and teaching methodology for careers in commerce education and corporate administration.",
    learn: ["Financial Accounting & Commerce", "Office Technology & Digital Administration", "Entrepreneurship Education", "Vocational & Business Pedagogy"],
    jamb: ["Economics", "Mathematics", "Financial Accounting, Commerce, or Government"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Financial Accounting", "One other relevant subject"],
    careers: [
      ["Commerce & Accounting Educator", "Teach business studies and accounting in schools."],
      ["Administrative & Office Manager", "Coordinate operations and corporate training."],
      ["Entrepreneurship Coach", "Design small-business and financial literacy bootcamps."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "195+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "195+", "Moderate"]
    ]
  },
  {
    id: "chemistry-education",
    name: "Chemistry Education",
    degree: "B.Sc. (Ed.) Chemistry",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "High",
    universityCount: "45+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, ABU, UNN, BUK +40",
    tags: ["Chemistry", "Math/Physics", "Biology"],
    summary: "5 O'Level Credits incl. English, Math & Chemistry.",
    overview: "Chemistry Education combines core organic, inorganic, and analytical chemistry with modern STEM teaching methods and laboratory safety.",
    learn: ["Organic, Inorganic & Physical Chemistry", "Chemical Lab Safety & Instrumentation", "STEM Instructional Design", "Educational Measurement & Evaluation"],
    jamb: ["Chemistry", "Mathematics or Physics", "Biology or Physics"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Physics", "Biology"],
    careers: [
      ["Chemistry Educator", "Teach chemistry across secondary schools and A-level centers."],
      ["EdTech STEM Content Creator", "Develop interactive chemistry simulations and video lessons."],
      ["School Lab Technologist", "Manage laboratory safety and practical exam preparations."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "computer-science-education",
    name: "Computer Science Education",
    degree: "B.Sc. (Ed.) Computer Science",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "Very High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNN, LASU, FUTMINNA +30",
    tags: ["Math", "Physics", "Chemistry/Economics"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Computer Science Education blends programming, database systems, and EdTech pedagogy to prepare coding instructors and digital learning leaders.",
    learn: ["Programming & Web Development", "Educational Technology & E-Learning Design", "Computer Networks & Databases", "STEM Pedagogy & Curriculum Development"],
    jamb: ["Mathematics", "Physics", "Chemistry, Biology, or Economics"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry or Computer Studies", "One other science subject"],
    careers: [
      ["ICT & Coding Educator", "Teach computer science and robotics in schools and academies."],
      ["EdTech Instructional Designer", "Build online courses and interactive coding platforms."],
      ["School Systems Administrator", "Manage campus networks and digital learning portals."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "210+", "Moderate-High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "195+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "200+", "Moderate"]
    ]
  },
  {
    id: "early-childhood-education",
    name: "Early Childhood Education",
    degree: "B.Ed. Early Childhood Education",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, LASU, UNN +25",
    tags: ["Lit-in-Eng", "Govt/History", "CRK/Economics"],
    summary: "5 O'Level Credits incl. English & Mathematics.",
    overview: "Early Childhood Education focuses on cognitive, emotional, and foundational literacy development for children aged 0 to 8 years.",
    learn: ["Child Development & Learning Psychology", "Play-Based & Montessori Pedagogy", "Early Literacy & Numeracy Instruction", "Inclusive & Special Needs Foundations"],
    jamb: ["Literature in English", "Government or History", "Economics, Biology, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Biology or Health Science", "Literature in English or Government", "One other relevant subject"],
    careers: [
      ["Early Years / Montessori Educator", "Teach foundational skills in preschools and primary academies."],
      ["Childcare Center Director", "Establish and manage early learning schools."],
      ["Children's Educational Author", "Create early-learning books, games, and digital apps."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "195+", "Moderate"]
    ]
  },
  {
    id: "economics-education",
    name: "Economics Education",
    degree: "B.Sc. (Ed.) Economics",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, UNILORIN +35",
    tags: ["Economics", "Math", "Govt/Geography"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Economics Education combines micro/macroeconomic theory and quantitative methods with teaching methodologies for senior secondary and college instruction.",
    learn: ["Microeconomics & Macroeconomics", "Applied Statistics & Econometrics", "Economics Teaching Methodology", "Educational Finance & Planning"],
    jamb: ["Economics", "Mathematics", "Government, Geography, or Commerce"],
    olevel: ["English Language", "Mathematics", "Economics", "Government or Geography", "One other relevant subject"],
    careers: [
      ["Economics Teacher / Lecturer", "Teach economics and financial literacy in schools."],
      ["Education Policy & Finance Analyst", "Evaluate school funding and educational budgets."],
      ["Corporate Training Analyst", "Deliver financial and business workshops."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "210+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "195+", "Moderate"]
    ]
  },
  {
    id: "educational-management",
    name: "Educational Management",
    degree: "B.Ed. / B.Sc. (Ed.) Educational Management",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNILORIN, LASU +35",
    tags: ["Economics", "Govt/History", "Math/Lit"],
    summary: "5 O'Level Credits incl. English, Math & 3 subjects.",
    overview: "Educational Management trains future school principals, education planners, human-resource administrators, and academic operations leaders.",
    learn: ["School Administration & Leadership", "Educational Planning & Economics of Education", "Education Law & Quality Assurance", "Human Resource Management in Schools"],
    jamb: ["Economics", "Government or History", "Mathematics, Literature in English, or Geography"],
    olevel: ["English Language", "Mathematics", "Economics or Government", "Two other relevant Arts or Social Science subjects"],
    careers: [
      ["School Administrator / Principal", "Lead operations, staffing, and academic quality in schools."],
      ["Education Quality Assurance Officer", "Inspect and accredit institutions for ministries of education."],
      ["EdTech Operations Manager", "Coordinate learning programs and student success teams."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "195+", "Moderate"]
    ]
  },
  {
    id: "english-education",
    name: "English Education",
    degree: "B.A. (Ed.) English",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "High",
    universityCount: "55+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, UNN, UNILORIN +50",
    tags: ["Lit-in-Eng", "Govt/History", "CRK/IRS"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview: "English Education prepares specialists in English grammar, literature, ESL instruction, and communication training for schools and media organizations.",
    learn: ["English Syntax, Phonetics & Semantics", "African & World Literature", "Teaching English as a Second Language (TESL)", "Classroom Assessment & Literacy"],
    jamb: ["Literature in English", "Government or History", "CRK/IRS, Economics, or French"],
    olevel: ["English Language", "Literature in English", "History or Government", "Mathematics (Pass/Credit)", "One other Arts/Social Science subject"],
    careers: [
      ["English & Literature Educator", "Teach English language and exam prep in schools."],
      ["ESL / IELTS Coach", "Train professionals and students for international English exams."],
      ["Editorial & Curriculum Writer", "Author textbooks and digital literacy courses."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "200+", "Moderate"]
    ]
  },
  {
    id: "guidance-counselling",
    name: "Guidance and Counselling",
    degree: "B.Ed. / B.Sc. (Ed.) Guidance & Counselling",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNILORIN, OAU +35",
    tags: ["Govt/History", "Economics", "Biology/Lit"],
    summary: "5 O'Level Credits incl. English & Mathematics.",
    overview: "Guidance and Counselling trains career counselors, student mental-health advocates, and behavioral advisors for schools, NGOs, and HR departments.",
    learn: ["Counselling Theories & Psychotherapy Basics", "Career Guidance & Vocational Testing", "Adolescent Psychology & Mental Wellness", "Behavior Modification & Group Counselling"],
    jamb: ["Government or History", "Economics or Biology", "Literature in English or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Biology or Economics", "Government or Literature in English", "One other relevant subject"],
    careers: [
      ["School & Career Counsellor", "Guide secondary students on subject selection and career paths."],
      ["Youth Mental Health Advocate", "Support student well-being in schools and NGOs."],
      ["HR & Employee Wellness Officer", "Facilitate workplace coaching and talent support."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "195+", "Moderate"]
    ]
  },
  {
    id: "mathematics-education",
    name: "Mathematics Education",
    degree: "B.Sc. (Ed.) Mathematics",
    faculty: "Faculty of Education",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Very High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNN, ABU, LASU +45",
    tags: ["Math", "Physics", "Chemistry/Economics"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Mathematics Education pairs pure and applied mathematics with innovative STEM pedagogy to solve the high demand for qualified math educators.",
    learn: ["Calculus, Linear Algebra & Statistics", "Problem-Solving & Math Pedagogy", "Digital Math Tools & Simulations", "Educational Testing & Curriculum"],
    jamb: ["Mathematics", "Physics", "Chemistry, Biology, or Economics"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry or Economics", "One other science subject"],
    careers: [
      ["Mathematics Educator", "Teach mathematics and further math in secondary colleges."],
      ["Quantitative Content Designer", "Create interactive STEM assessments and EdTech modules."],
      ["Data & Exam Analytics Officer", "Analyze student performance metrics for testing bodies."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "205+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "200+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "195+", "Moderate"]
    ]
  },

  // Engineering & Technology (16: Agricultural Eng + 15 others)
  {
    id: "agricultural-engineering",
    name: "Agricultural Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "FUNAAB, FUTA, UI, OAU, ABU +25",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Agricultural Engineering applies mechanical, civil, and electrical engineering to farm mechanization, irrigation systems, food processing machinery, and post-harvest storage.",
    learn: ["Farm Power & Machinery Design", "Irrigation, Drainage & Hydrology", "Crop Processing & Storage Structures", "Precision Agriculture & Bio-Energy"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Agricultural Science"],
    careers: [
      ["Farm Mechanization Engineer", "Design and maintain tractors, harvesters, and processing mills."],
      ["Irrigation & Water Engineer", "Build sustainable irrigation systems for commercial farms."],
      ["Agro-Processing Plant Engineer", "Automate grain milling, drying, and cold-chain storage."]
    ],
    universities: [
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "205+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "210+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "aerospace-engineering",
    name: "Aerospace Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "220 - 260 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "8+ accredited Nigerian Universities",
    shortUnis: "KWASU, AFIT, ABU +5",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Aerospace Engineering covers aerodynamics, aircraft propulsion, flight mechanics, avionics, and spacecraft structural design.",
    learn: ["Aerodynamics & Flight Dynamics", "Aircraft Structures & Propulsion Systems", "Avionics & Flight Control", "UAV / Drone Systems Engineering"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Technical Drawing"],
    careers: [
      ["Aerospace & Avionics Engineer", "Maintain and design aircraft and satellite subsystems."],
      ["Drone / UAV Systems Engineer", "Build autonomous drones for mapping, security, and agriculture."],
      ["Aviation Maintenance Engineer", "Lead airframe and propulsion safety inspections."]
    ],
    universities: [
      ["Ahmadu Bello University (ABU)", "Kaduna State", "225+", "High"],
      ["Air Force Institute of Technology (AFIT)", "Kaduna State", "220+", "High"],
      ["Kwara State University (KWASU)", "Kwara State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "automotive-engineering",
    name: "Automotive Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "ABU, AFIT, ATBU +7",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Automotive Engineering focuses on vehicle chassis design, internal combustion and electric powertrains, diagnostics, and automotive manufacturing.",
    learn: ["Vehicle Dynamics & Chassis Design", "Electric & Hybrid Powertrain Systems", "Automotive Electronics & Diagnostics", "Manufacturing & Fleet Reliability"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Technical Drawing"],
    careers: [
      ["Automotive Design & EV Engineer", "Develop electric mobility and locally assembled vehicles."],
      ["Fleet & Diagnostics Manager", "Oversee diagnostics and maintenance for logistics fleets."],
      ["Manufacturing Quality Engineer", "Manage assembly-line standards in automotive plants."]
    ],
    universities: [
      ["Ahmadu Bello University (ABU)", "Kaduna State", "215+", "Moderate-High"],
      ["Air Force Institute of Technology (AFIT)", "Kaduna State", "205+", "Moderate"],
      ["Abubakar Tafawa Balewa University (ATBU)", "Bauchi State", "200+", "Moderate"]
    ]
  },
  {
    id: "biomedical-engineering",
    name: "Biomedical Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "225 - 265 (JAMB)",
    demand: "Very High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNILORIN, FUTO, ABUAD +11",
    tags: ["Math", "Physics", "Chemistry/Bio"],
    summary: "5 O'Level Credits incl. English, Math, Physics, Chem & Bio.",
    overview: "Biomedical Engineering bridges engineering and medicine to design diagnostic imaging devices, prosthetics, patient monitors, and hospital medical equipment.",
    learn: ["Medical Instrumentation & Biosensors", "Biomechanics & Biomaterials", "Medical Imaging & Signal Processing", "Clinical Equipment Maintenance"],
    jamb: ["Mathematics", "Physics", "Chemistry (or Biology per institution)"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology"],
    careers: [
      ["Clinical / Hospital Biomedical Engineer", "Calibrate and maintain ICU, MRI, and dialysis equipment."],
      ["Medical Device Design Engineer", "Build affordable diagnostic devices and prosthetics."],
      ["Healthcare Tech Specialist", "Support medical equipment deployment across hospitals."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "250+", "High"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "235+", "High"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "225+", "Moderate-High"]
    ]
  },
  {
    id: "industrial-production-engineering",
    name: "Industrial and Production Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "205 - 245 (JAMB)",
    demand: "High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UI, FUTA, UNIBEN, FUTO +16",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Industrial and Production Engineering optimizes manufacturing systems, supply chains, ergonomics, and quality engineering across factories and logistics.",
    learn: ["Operations Research & Supply Chain", "Lean Manufacturing & Six Sigma", "Ergonomics & Safety Engineering", "Production Planning & Automation"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Economics"],
    careers: [
      ["Supply Chain & Operations Engineer", "Optimize factory throughput and distribution logistics."],
      ["Quality & Lean Six Sigma Engineer", "Reduce manufacturing defects and operational waste."],
      ["Plant Production Manager", "Direct industrial manufacturing lines and maintenance."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "230+", "High"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "215+", "Moderate-High"],
      ["University of Benin (UNIBEN)", "Edo State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "marine-engineering",
    name: "Marine Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "215 - 250 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "FUPRE, RSU, UNIPORT, NDU +8",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Marine Engineering covers ship propulsion, offshore oil & gas platforms, naval architecture, and marine mechanical systems.",
    learn: ["Marine Propulsion & Ship Machinery", "Naval Architecture & Hydrodynamics", "Offshore Platform & Subsea Systems", "Maritime Safety & Power Generation"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Technical Drawing"],
    careers: [
      ["Marine / Shipboard Engineer", "Operate propulsion and auxiliary power on commercial vessels."],
      ["Offshore & Subsea Engineer", "Support offshore energy rigs and marine pipelines."],
      ["Port & Shipyard Surveyor", "Inspect vessel safety and maritime compliance."]
    ],
    universities: [
      ["Federal University of Petroleum Resources (FUPRE)", "Delta State", "225+", "High"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "220+", "Moderate-High"],
      ["Rivers State University (RSU)", "Rivers State", "210+", "Moderate"]
    ]
  },
  {
    id: "mechatronics-engineering",
    name: "Mechatronics Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "215 - 255 (JAMB)",
    demand: "Very High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "FUNAAB, FUTMINNA, ABU, FUTO +14",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Mechatronics Engineering unifies mechanical engineering, electronics, robotics, and embedded control systems to build smart automated machines.",
    learn: ["Robotics & Autonomous Actuators", "Microcontrollers & PLC Automation", "Sensors, Control Systems & Instrumentation", "CAD/CAM & Smart Manufacturing"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Biology"],
    careers: [
      ["Robotics & Automation Engineer", "Build automated factory lines and robotic systems."],
      ["Embedded Control Engineer", "Design smart IoT and industrial PLC controllers."],
      ["Mechatronic Systems Designer", "Develop medical, agricultural, and industrial machines."]
    ],
    universities: [
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "225+", "High"],
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "220+", "Moderate-High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "225+", "High"]
    ]
  },
  {
    id: "metallurgical-materials-engineering",
    name: "Metallurgical and Materials Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "Moderate-High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, FUTA, FUTO, ABU +15",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Metallurgical and Materials Engineering studies metal extraction, corrosion prevention, composites, polymers, and nanomaterials for energy and manufacturing.",
    learn: ["Extractive & Physical Metallurgy", "Corrosion Engineering & Failure Analysis", "Polymers, Ceramics & Composites", "Materials Characterization & Testing"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Biology"],
    careers: [
      ["Corrosion & Integrity Engineer", "Prevent pipeline and structural degradation in oil & gas."],
      ["Materials & QA Engineer", "Test alloys, concrete, and industrial polymers."],
      ["Foundry & Steel Plant Engineer", "Manage metal refining and fabrication operations."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "215+", "Moderate-High"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "205+", "Moderate"]
    ]
  },
  {
    id: "mining-engineering",
    name: "Mining Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "FUTA, UNIJOS, FUTMINNA +7",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Mining Engineering focuses on safe mineral exploration, quarry and underground excavation, ore processing, and mine environmental reclamation.",
    learn: ["Surface & Underground Mine Design", "Rock Mechanics & Blasting Safety", "Mineral Processing & Beneficiation", "Mine Ventilation & Reclamation"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Geography or Biology"],
    careers: [
      ["Mining & Quarry Operations Engineer", "Manage solid mineral extraction and quarry blasting."],
      ["Mineral Processing Engineer", "Separate and refine lithium, gold, iron, and limestone ores."],
      ["Geotechnical & Mine Safety Specialist", "Ensure excavation stability and HSE compliance."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "205+", "Moderate"],
      ["University of Jos (UNIJOS)", "Plateau State", "195+", "Moderate"],
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "195+", "Moderate"]
    ]
  },
  {
    id: "petroleum-engineering",
    name: "Petroleum Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "225 - 265 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNIPORT, UNIBEN, FUTO +20",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Petroleum Engineering prepares engineers to explore, drill, model reservoirs, and safely produce crude oil and natural gas resources.",
    learn: ["Reservoir Engineering & Simulation", "Drilling & Well Completion Engineering", "Production & Natural Gas Engineering", "Energy Economics & HSE Compliance"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Biology"],
    careers: [
      ["Reservoir Engineer", "Model underground oil & gas reserves to maximize recovery."],
      ["Drilling & Completion Engineer", "Plan safe onshore and deepwater well drilling."],
      ["Production & Gas Operations Engineer", "Optimize oilfield output and gas processing."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "245+", "High"],
      ["University of Lagos (UNILAG)", "Lagos State", "250+", "High"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "235+", "High"]
    ]
  },
  {
    id: "polymer-textile-engineering",
    name: "Polymer and Textile Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "Moderate",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "FUTO, ABU +8",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Polymer and Textile Engineering focuses on synthetic plastics, rubber, technical fibers, textile manufacturing, and sustainable polymer recycling.",
    learn: ["Polymer Synthesis & Rheology", "Plastics & Rubber Processing", "Textile Manufacturing & Dye Chemistry", "Sustainable Polymer Recycling"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Further Mathematics"],
    careers: [
      ["Polymer & Plastics Engineer", "Manage extrusion, molding, and packaging production."],
      ["Textile Quality & Dyeing Engineer", "Oversee industrial fabric finishing and quality tests."],
      ["Recycling & Materials Specialist", "Develop circular plastic-recovery systems."]
    ],
    universities: [
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "200+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "195+", "Moderate"]
    ]
  },
  {
    id: "structural-engineering",
    name: "Structural Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "210 - 245 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNIBEN, UNILAG, FUTO +9",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Structural Engineering specializes in analyzing and designing safe load-bearing frameworks for skyscrapers, long-span bridges, towers, and industrial plants.",
    learn: ["Structural Mechanics & Finite Element Analysis", "Reinforced Concrete & Steel Design", "Bridge & High-Rise Engineering", "Building Codes & Seismic Resilience"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Technical Drawing or Further Mathematics"],
    careers: [
      ["Structural Design Engineer", "Design concrete and steel frames for commercial buildings."],
      ["Bridge & Infrastructure Specialist", "Engineer flyovers, marine jetties, and towers."],
      ["Structural Integrity Inspector", "Audit existing buildings for load safety and retrofitting."]
    ],
    universities: [
      ["University of Benin (UNIBEN)", "Edo State", "220+", "Moderate-High"],
      ["University of Lagos (UNILAG)", "Lagos State", "240+", "High"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "systems-engineering",
    name: "Systems Engineering",
    degree: "Bachelor of Engineering / B.Sc.",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "225 - 260 (JAMB)",
    demand: "Very High",
    universityCount: "8+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU +6",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Systems Engineering integrates applied mathematics, robotics, control theory, operations research, and software simulation to solve complex multidisciplinary engineering challenges.",
    learn: ["Mathematical Modelling & Simulation", "Robotics, AI & Control Systems", "Operations Research & Optimization", "Complex Systems Architecture"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Biology"],
    careers: [
      ["Systems & Robotics Engineer", "Design integrated hardware-software automation systems."],
      ["Quantitative Operations Analyst", "Optimize logistics, energy grids, and telecom networks."],
      ["AI & Simulation Engineer", "Build digital twins and predictive engineering models."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "250+", "High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "235+", "High"]
    ]
  },
  {
    id: "telecommunication-engineering",
    name: "Telecommunication Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "210 - 250 (JAMB)",
    demand: "High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "FUTMINNA, ABU, UNILORIN, AFIT +11",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Telecommunication Engineering focuses on designing RF antennas, fiber-optic networks, satellite links, and high-speed wireless communication hardware.",
    learn: ["Electromagnetics & Antenna Design", "Digital Signal Processing & Coding", "Optical Fiber & Satellite Systems", "Mobile Network Hardware & 5G"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Further Mathematics or Biology"],
    careers: [
      ["Telecoms Infrastructure Engineer", "Deploy base stations, microwave links, and fiber networks."],
      ["RF & Satellite Systems Engineer", "Design broadcast and satellite communication links."],
      ["Network Hardware Architect", "Build carrier-grade routing and switching systems."]
    ],
    universities: [
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "215+", "Moderate-High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "225+", "High"],
      ["Air Force Institute of Technology (AFIT)", "Kaduna State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "water-resources-engineering",
    name: "Water Resources Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "Moderate-High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "ABU, FUNAAB, UNILORIN +12",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Water Resources Engineering addresses dam design, urban flood control, municipal water treatment, and sustainable groundwater management.",
    learn: ["Open Channel Hydraulics & Hydrology", "Dam, Reservoir & Flood Control Design", "Water & Wastewater Treatment Plants", "Hydrogeology & Environmental Flow"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Geography"],
    careers: [
      ["Hydrologist / Flood Control Engineer", "Design urban drainage and river-basin flood defenses."],
      ["Water Treatment Plant Engineer", "Build municipal clean-water and sanitation infrastructure."],
      ["Environmental Water Consultant", "Assess groundwater sustainability for industries and cities."]
    ],
    universities: [
      ["Ahmadu Bello University (ABU)", "Kaduna State", "205+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "195+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "205+", "Moderate"]
    ]
  },
  {
    id: "wood-products-engineering",
    name: "Wood Products Engineering",
    degree: "Bachelor of Engineering (B.Eng.)",
    faculty: "Faculty of Engineering",
    duration: "5 Years Duration",
    cutoff: "185 - 215 (JAMB)",
    demand: "Moderate",
    universityCount: "8+ accredited Nigerian Universities",
    shortUnis: "UI, FUTA +6",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Wood Products Engineering applies structural mechanics and industrial processing to engineered timber, sustainable furniture manufacturing, and bio-composites.",
    learn: ["Wood Mechanics & Timber Structures", "Sawmilling, Seasoning & Preservation", "Plywood, Composite & Pulp Processing", "Industrial Furniture & Plant Design"],
    jamb: ["Mathematics", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Technical Drawing"],
    careers: [
      ["Timber & Bio-Composites Engineer", "Develop engineered wood beams and sustainable building panels."],
      ["Furniture Production Manager", "Run automated woodworking and interior manufacturing plants."],
      ["Pulp & Packaging Engineer", "Manage sustainable paper and fiber-board production."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "190+", "Moderate"]
    ]
  },

  // Environmental Sciences (7)
  {
    id: "building",
    name: "Building",
    degree: "Bachelor of Science (B.Sc. / B.Tech.) Building",
    faculty: "Faculty of Environmental Sciences",
    duration: "5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, ABU, ATBU, FUTA +20",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Building prepares registered builders who manage construction technology, structural quality, site production, safety, and building maintenance.",
    learn: ["Construction Technology & Site Management", "Building Structures & Concrete Testing", "Construction Health, Safety & Law", "Building Services & Facility Maintenance"],
    jamb: ["Mathematics", "Physics", "Chemistry or Geography/Technical Drawing"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Technical Drawing, Geography, or Economics"],
    careers: [
      ["Registered Builder / Construction Manager", "Lead on-site building execution and quality control."],
      ["Project Controls & Safety Officer", "Manage construction schedules and site HSE compliance."],
      ["Building Maintenance Consultant", "Audit structural health and refurbish commercial assets."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "215+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "205+", "Moderate"]
    ]
  },
  {
    id: "environmental-management",
    name: "Environmental Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Environmental Sciences",
    duration: "4 - 5 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNIZIK, FUTO, UNICAL, ATBU +20",
    tags: ["Geography", "Biology/Chem", "Math/Econs"],
    summary: "5 O'Level Credits incl. English, Math, Geo & Bio/Chem.",
    overview: "Environmental Management equips professionals to conduct Environmental Impact Assessments (EIA), manage waste and climate risk, and drive corporate ESG sustainability.",
    learn: ["Environmental Impact Assessment (EIA)", "Waste Management & Pollution Control", "Climate Change & ESG Reporting", "GIS & Natural Resource Governance"],
    jamb: ["Geography", "Biology or Chemistry", "Mathematics, Physics, or Economics"],
    olevel: ["English Language", "Mathematics", "Geography", "Biology or Chemistry", "Physics or Economics"],
    careers: [
      ["ESG & Sustainability Consultant", "Help corporations meet environmental and climate standards."],
      ["EIA & Compliance Officer", "Conduct environmental audits for energy and construction projects."],
      ["Waste & Circular Economy Manager", "Design urban recycling and pollution-control programs."]
    ],
    universities: [
      ["Nnamdi Azikiwe University (UNIZIK)", "Anambra State", "205+", "Moderate"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "200+", "Moderate"],
      ["University of Calabar (UNICAL)", "Cross River State", "195+", "Moderate"]
    ]
  },
  {
    id: "geography-environmental-science",
    name: "Geography and Environmental Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Environmental Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, UNN, UNICAL +30",
    tags: ["Geography", "Math/Econs", "Biology/Physics"],
    summary: "5 O'Level Credits incl. English, Math & Geography.",
    overview: "Geography and Environmental Science combines physical geography, remote sensing, GIS spatial analysis, and human-environment interactions.",
    learn: ["Geographic Information Systems (GIS)", "Remote Sensing & Cartography", "Climatology & Geomorphology", "Regional Development & Resource Planning"],
    jamb: ["Geography", "Mathematics or Economics", "Biology, Chemistry, or Government"],
    olevel: ["English Language", "Mathematics", "Geography", "Two other Social Science or Science subjects"],
    careers: [
      ["GIS & Geospatial Analyst", "Analyze satellite and location data for logistics and urban planning."],
      ["Climate & Weather Risk Specialist", "Model drought, flooding, and climate impacts."],
      ["Environmental Planner", "Support regional land-use and conservation projects."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"],
      ["University of Calabar (UNICAL)", "Cross River State", "190+", "Moderate"]
    ]
  },
  {
    id: "landscape-architecture",
    name: "Landscape Architecture",
    degree: "B.Sc. / B.Tech. Landscape Architecture",
    faculty: "Faculty of Environmental Sciences",
    duration: "5 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "FUTA, ABU, UNILAG +7",
    tags: ["Math", "Physics/Geo", "Fine Arts/Bio"],
    summary: "5 O'Level Credits incl. English, Math & Physics/Geo.",
    overview: "Landscape Architecture focuses on designing sustainable urban parks, resort grounds, green campuses, and ecological outdoor spaces.",
    learn: ["Landscape Design & Site Planning", "Urban Ecology & Horticulture", "Stormwater & Green Infrastructure", "3D Landscape Visualization"],
    jamb: ["Mathematics", "Physics or Geography", "Chemistry, Biology, or Fine Arts"],
    olevel: ["English Language", "Mathematics", "Physics or Geography", "Biology or Chemistry", "Fine Arts or Technical Drawing"],
    careers: [
      ["Landscape Designer", "Design parks, estates, hospitality resorts, and civic plazas."],
      ["Urban Green-Space Planner", "Integrate climate-resilient trees and drainage into cities."],
      ["Environmental Restoration Designer", "Reclaim quarries, waterfronts, and degraded urban sites."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "200+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "195+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "quantity-surveying",
    name: "Quantity Surveying",
    degree: "B.Sc. / B.Tech. Quantity Surveying",
    faculty: "Faculty of Environmental Sciences",
    duration: "5 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, FUTA, ABU, ATBU +20",
    tags: ["Math", "Physics", "Economics/Chem"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Quantity Surveying trains construction cost engineers who prepare bills of quantities, manage procurement contracts, and control budgets on major infrastructure projects.",
    learn: ["Measurement & Bills of Quantities", "Construction Cost Estimation & Tendering", "Contract Administration & Procurement Law", "Project Cost Control & Valuation"],
    jamb: ["Mathematics", "Physics", "Chemistry, Economics, or Geography"],
    olevel: ["English Language", "Mathematics", "Physics", "Economics or Chemistry", "One other relevant subject"],
    careers: [
      ["Quantity Surveyor / Cost Engineer", "Manage budgets and tenders for real estate and civil projects."],
      ["Contracts & Procurement Manager", "Draft construction contracts and evaluate contractor bids."],
      ["Commercial Project Manager", "Track financial performance across infrastructure builds."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "230+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "215+", "Moderate-High"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "210+", "Moderate"]
    ]
  },
  {
    id: "surveying-geoinformatics",
    name: "Surveying and Geoinformatics",
    degree: "B.Sc. / B.Tech. Surveying & Geoinformatics",
    faculty: "Faculty of Environmental Sciences",
    duration: "5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNN, FUTA, ABU, ATBU +20",
    tags: ["Math", "Physics", "Geography/Chem"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Surveying and Geoinformatics combines precision land surveying, GNSS satellite positioning, drone photogrammetry, and GIS mapping.",
    learn: ["Cadastral & Engineering Surveying", "GNSS & Drone Photogrammetry", "Hydrographic & Geodetic Surveying", "GIS Spatial Database Engineering"],
    jamb: ["Mathematics", "Physics", "Geography, Chemistry, or Technical Drawing"],
    olevel: ["English Language", "Mathematics", "Physics", "Geography or Chemistry", "One other relevant subject"],
    careers: [
      ["Registered Land & Engineering Surveyor", "Survey land boundaries, roads, and pipeline corridors."],
      ["Drone Mapping & Photogrammetry Specialist", "Capture high-resolution aerial 3D terrain models."],
      ["Hydrographic Surveyor", "Map offshore seabed pipelines, ports, and waterways."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "205+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "205+", "Moderate"]
    ]
  },
  {
    id: "urban-regional-planning",
    name: "Urban and Regional Planning",
    degree: "B.URP / B.Sc. / B.Tech.",
    faculty: "Faculty of Environmental Sciences",
    duration: "5 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "Moderate-High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, ABU, FUTA, UNN +20",
    tags: ["Math", "Geography", "Economics/Physics"],
    summary: "5 O'Level Credits incl. English, Math & Geography.",
    overview: "Urban and Regional Planning designs sustainable cities, smart transit networks, housing masterplans, and zoning frameworks for rapidly growing Nigerian urban centers.",
    learn: ["Urban Land-Use & Master Planning", "Transportation & Housing Policy", "GIS Mapping & Regional Economics", "Environmental Planning & Zoning Law"],
    jamb: ["Mathematics", "Geography", "Economics, Physics, or Government"],
    olevel: ["English Language", "Mathematics", "Geography", "Economics or Physics", "One other relevant subject"],
    careers: [
      ["Town / Urban Planner", "Design smart city districts, estates, and masterplans."],
      ["Transport & Mobility Planner", "Plan bus rapid transit, road corridors, and pedestrian cities."],
      ["Real Estate Feasibility Analyst", "Assess land zoning and development viability."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "220+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "210+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "200+", "Moderate"]
    ]
  },

  // Law & Security (3)
  {
    id: "common-islamic-law",
    name: "Common and Islamic Law",
    degree: "Bachelor of Laws (LL.B.)",
    faculty: "Faculty of Law",
    duration: "5 Years Duration",
    cutoff: "240 - 275 (JAMB)",
    demand: "Very High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNILORIN, ABU, BUK, UNIMAID +8",
    tags: ["Lit-in-Eng", "IRS", "Govt/History"],
    summary: "5 O'Level Credits incl. English, Lit-in-Eng & IRS.",
    overview: "Common and Islamic Law trains dual-qualified legal practitioners versed in Nigerian statutory/common law as well as Islamic jurisprudence (Sharia).",
    learn: ["Nigerian Constitutional & Contract Law", "Islamic Jurisprudence (Usul al-Fiqh)", "Commercial, Property & Family Law", "Advocacy, Legal Drafting & Arbitration"],
    jamb: ["Literature in English", "Islamic Religious Studies (IRS) or Arabic", "Government or History"],
    olevel: ["English Language", "Literature in English", "Islamic Religious Studies", "Government or History", "Mathematics (Pass/Credit per school)"],
    careers: [
      ["Barrister & Solicitor", "Practice civil, corporate, and Sharia appellate law in Nigeria."],
      ["Islamic Finance Legal Counsel", "Structure Sukuk bonds and non-interest banking contracts."],
      ["Magistrate / Judicial Officer", "Preside over courts of record and arbitration panels."]
    ],
    universities: [
      ["University of Ilorin (UNILORIN)", "Kwara State", "255+", "Very High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "245+", "High"],
      ["Bayero University Kano (BUK)", "Kano State", "245+", "High"]
    ]
  },
  {
    id: "criminology-security-studies",
    name: "Criminology and Security Studies",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences / Law",
    duration: "4 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILORIN, BUK, UNIZIK, NOUN +20",
    tags: ["Govt/History", "Economics", "Lit-in-Eng/CRK"],
    summary: "5 O'Level Credits incl. English, Math & Govt.",
    overview: "Criminology and Security Studies examines criminal behavior, intelligence analysis, cybercrime forensics, policing reform, and corporate risk management.",
    learn: ["Theories of Crime & Criminal Justice", "Intelligence, Policing & Counter-Terrorism", "Cybercrime & Forensic Investigation", "Corporate Security & Risk Management"],
    jamb: ["Government or History", "Economics or Geography", "Literature in English, Sociology, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government or History", "Economics or Geography", "One other Social Science/Arts subject"],
    careers: [
      ["Intelligence & Security Analyst", "Work with security agencies, banks, and risk consultancies."],
      ["Fraud & Forensic Investigator", "Investigate financial crime and compliance breaches."],
      ["Correctional & Justice Policy Officer", "Support criminal justice reform and rehabilitation."]
    ],
    universities: [
      ["University of Ilorin (UNILORIN)", "Kwara State", "220+", "Moderate-High"],
      ["Bayero University Kano (BUK)", "Kano State", "205+", "Moderate"],
      ["Nnamdi Azikiwe University (UNIZIK)", "Anambra State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "peace-studies-conflict-resolution",
    name: "Peace Studies and Conflict Resolution",
    degree: "Bachelor of Science (B.Sc.) / B.A.",
    faculty: "Faculty of Social Sciences / Arts",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "Moderate-High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UI, UNIBEN, UNILORIN, ABUAD +20",
    tags: ["Govt/History", "Economics", "Lit-in-Eng/CRK"],
    summary: "5 O'Level Credits incl. English & Govt/History.",
    overview: "Peace Studies and Conflict Resolution trains mediators, humanitarian coordinators, and policy analysts in negotiation, peacebuilding, and post-conflict reconstruction.",
    learn: ["Conflict Analysis & Early Warning", "Mediation, Negotiation & Arbitration", "Humanitarian Law & Refugee Protection", "Peacebuilding & Community Reconciliation"],
    jamb: ["Government or History", "Economics or Geography", "Literature in English or CRK/IRS"],
    olevel: ["English Language", "Mathematics (Pass/Credit)", "Government or History", "Economics or Literature", "One other Arts/Social Science subject"],
    careers: [
      ["Humanitarian & NGO Program Officer", "Coordinate relief and peace initiatives with UN and NGOs."],
      ["Mediator & Conflict Consultant", "Facilitate community, labor, and corporate dispute resolution."],
      ["Public Policy & Diplomacy Analyst", "Advise on regional stability and governance."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "200+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "200+", "Moderate"]
    ]
  },

  // Management & Administration (10)
  {
    id: "business-management",
    name: "Business Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNIPORT, UNICAL, UNN, UNIBEN +30",
    tags: ["Math", "Economics", "Commerce/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Business Management builds strategic leadership, financial literacy, project management, and operational skills for running modern enterprises.",
    learn: ["Strategic & Operations Management", "Managerial Economics & Accounting", "Organizational Leadership & Ethics", "Project & Change Management"],
    jamb: ["Mathematics", "Economics", "Commerce, Government, or Financial Accounting"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Government", "One other relevant subject"],
    careers: [
      ["Business Operations Lead", "Manage multi-team workflows and revenue targets."],
      ["Strategy & Management Consultant", "Improve company profitability and market expansion."],
      ["Startup Founder / General Manager", "Launch and scale commercial ventures."]
    ],
    universities: [
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "210+", "Moderate"],
      ["University of Calabar (UNICAL)", "Cross River State", "200+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "cooperative-economics",
    name: "Cooperative Economics and Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "UNIZIK, FUNAAB, MOUAU +12",
    tags: ["Math", "Economics", "Commerce/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Cooperative Economics and Management focuses on cooperative finance, microfinance institutions, agro-cooperatives, and community enterprise development.",
    learn: ["Cooperative Law & Governance", "Microfinance & Credit Administration", "Agribusiness & Rural Enterprise", "Financial Accounting & Auditing"],
    jamb: ["Mathematics", "Economics", "Commerce, Agricultural Science, or Government"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Government", "One other relevant subject"],
    careers: [
      ["Microfinance & Cooperative Manager", "Manage credit unions and member-owned savings cooperatives."],
      ["Agribusiness Cooperative Advisor", "Organize farmer cooperatives for bulk market access."],
      ["Community Finance Officer", "Administer SME empowerment grants and loans."]
    ],
    universities: [
      ["Nnamdi Azikiwe University (UNIZIK)", "Anambra State", "195+", "Moderate"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "185+", "Moderate"]
    ]
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "FUNAAB, UNILORIN, UNIBEN, FUTA +20",
    tags: ["Math", "Economics", "Commerce/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Entrepreneurship equips students with venture creation, lean startup validation, fundraising, digital marketing, and SME growth management skills.",
    learn: ["Opportunity Discovery & Lean Startup", "Venture Finance & Pitching", "Digital Marketing & E-Commerce", "SME Operations & Intellectual Property"],
    jamb: ["Mathematics", "Economics", "Commerce, Government, or Financial Accounting"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Government", "One other relevant subject"],
    careers: [
      ["Startup Founder / CEO", "Build and scale innovative technology or retail ventures."],
      ["Venture Analyst / Incubator Manager", "Support early-stage founders at tech hubs and accelerators."],
      ["SME Growth Consultant", "Help small businesses formalize operations and access capital."]
    ],
    universities: [
      ["University of Benin (UNIBEN)", "Edo State", "205+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "200+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "200+", "Moderate"]
    ]
  },
  {
    id: "hospitality-tourism",
    name: "Hospitality and Tourism Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Moderate-High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "FUNAAB, UNIPORT, UNICAL, MOUAU +16",
    tags: ["Economics", "Geography/Math", "Commerce/Food"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Hospitality and Tourism Management prepares managers for luxury hotels, airlines, eco-resorts, event management, and destination marketing.",
    learn: ["Hotel & Resort Operations", "Tourism Economics & Destination Marketing", "Event & Conference Management", "Food, Beverage & Customer Experience"],
    jamb: ["Economics", "Mathematics or Geography", "Commerce, Government, or Home Economics"],
    olevel: ["English Language", "Mathematics", "Economics or Geography", "Two other Social Science, Arts, or Science subjects"],
    careers: [
      ["Hotel & Resort General Manager", "Oversee guest experience, revenue, and hospitality staff."],
      ["Corporate Event & Travel Manager", "Plan conferences, festivals, and travel logistics."],
      ["Aviation & Hospitality Brand Lead", "Manage customer service for airlines and travel tech firms."]
    ],
    universities: [
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "185+", "Moderate"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "195+", "Moderate"],
      ["University of Calabar (UNICAL)", "Cross River State", "190+", "Moderate"]
    ]
  },
  {
    id: "human-resource-management",
    name: "Human Resource Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "UNILAG, LASU, COVENANT, MOUAU +14",
    tags: ["Math", "Economics", "Govt/Commerce"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Human Resource Management covers talent acquisition, compensation analytics, Nigerian labor law, performance management, and organizational culture.",
    learn: ["Talent Acquisition & Onboarding", "Nigerian Labour Law & Industrial Relations", "Compensation, Payroll & People Analytics", "Organizational Development & Culture"],
    jamb: ["Mathematics", "Economics", "Government, Commerce, or Accounting"],
    olevel: ["English Language", "Mathematics", "Economics", "Government or Commerce", "One other relevant subject"],
    careers: [
      ["HR Business Partner", "Align talent strategy with corporate business units."],
      ["Technical Recruiter / Talent Lead", "Source and hire skilled professionals for tech and finance."],
      ["Compensation & People Analytics Specialist", "Design competitive pay bands and retention programs."]
    ],
    universities: [
      ["Lagos State University (LASU)", "Lagos State", "210+", "Moderate-High"],
      ["Covenant University (CU)", "Ogun State", "205+", "Moderate-High"],
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "High"]
    ]
  },
  {
    id: "industrial-relations",
    name: "Industrial Relations and Personnel Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "200 - 240 (JAMB)",
    demand: "High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNILAG, LASU, UNIBEN, OOU +16",
    tags: ["Math", "Economics", "Govt/Commerce"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Industrial Relations and Personnel Management focuses on collective bargaining, workplace arbitration, labor regulations, and strategic personnel administration.",
    learn: ["Collective Bargaining & Trade Unionism", "Labour Law & Dispute Resolution", "Personnel Management & Training", "Workplace Safety & Organizational Behavior"],
    jamb: ["Mathematics", "Economics", "Government or Commerce"],
    olevel: ["English Language", "Mathematics", "Economics", "Government or Commerce", "One other relevant subject"],
    careers: [
      ["Employee & Labour Relations Manager", "Manage union negotiations and workplace compliance."],
      ["HR Generalist / Personnel Officer", "Oversee recruitment, appraisals, and HR operations."],
      ["Workplace Mediator", "Resolve organizational disputes and policy grievances."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "235+", "High"],
      ["Lagos State University (LASU)", "Lagos State", "210+", "Moderate-High"],
      ["University of Benin (UNIBEN)", "Edo State", "205+", "Moderate"]
    ]
  },
  {
    id: "insurance",
    name: "Insurance",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "UNILAG, LASU, UNIUYO, ESUT +14",
    tags: ["Math", "Economics", "Accounting/Commerce"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Insurance prepares risk underwriting, claims management, reinsurance, and insurtech specialists for Nigeria's expanding financial protection market.",
    learn: ["Risk Management & Underwriting", "Life, Health & Marine Insurance", "Reinsurance & Claims Settlement", "Insurtech & Regulatory Compliance (NAICOM)"],
    jamb: ["Mathematics", "Economics", "Financial Accounting, Commerce, or Government"],
    olevel: ["English Language", "Mathematics", "Economics", "Financial Accounting or Commerce", "One other relevant subject"],
    careers: [
      ["Risk Underwriter", "Assess corporate, marine, and health risks for insurers."],
      ["Claims & Reinsurance Specialist", "Manage complex claim settlements and reinsurance treaties."],
      ["Insurtech Product Manager", "Build digital micro-insurance and embedded protection products."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["Lagos State University (LASU)", "Lagos State", "205+", "Moderate"],
      ["University of Uyo (UNIUYO)", "Akwa Ibom State", "195+", "Moderate"]
    ]
  },
  {
    id: "marketing",
    name: "Marketing",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "190 - 225 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNN, UNIBEN, LASU, UNIPORT +35",
    tags: ["Math", "Economics", "Commerce/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Marketing covers consumer psychology, brand management, growth analytics, digital performance marketing, and commercial sales strategy.",
    learn: ["Consumer Behavior & Market Research", "Brand Management & Integrated Campaigns", "Digital & Growth Marketing Analytics", "B2B Sales & Distribution Channels"],
    jamb: ["Mathematics", "Economics", "Commerce, Government, or Financial Accounting"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Government", "One other relevant subject"],
    careers: [
      ["Brand & Growth Marketing Manager", "Drive customer acquisition and brand equity for FMCG and tech."],
      ["Market Research Analyst", "Turn consumer surveys and sales data into product strategy."],
      ["Digital Performance Marketer", "Run paid media, SEO, and conversion funnels."]
    ],
    universities: [
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "205+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "200+", "Moderate"],
      ["Lagos State University (LASU)", "Lagos State", "205+", "Moderate"]
    ]
  },
  {
    id: "office-information-management",
    name: "Office and Information Management",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 215 (JAMB)",
    demand: "Moderate-High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "RSU, LCU, BABCOCK +12",
    tags: ["Economics", "Commerce", "Govt/Math"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Office and Information Management trains executive administrators in digital records management, enterprise collaboration tools, and corporate governance.",
    learn: ["Executive Communication & Administration", "Electronic Records & Knowledge Management", "Office Automation & Cloud Workflows", "Corporate Governance & Event Planning"],
    jamb: ["Economics", "Commerce or Government", "Mathematics or Financial Accounting"],
    olevel: ["English Language", "Mathematics", "Economics", "Commerce or Office Practice", "One other relevant subject"],
    careers: [
      ["Executive Assistant / Chief of Staff", "Coordinate executive schedules, board meetings, and communications."],
      ["Records & Information Manager", "Manage corporate document compliance and digital archives."],
      ["Corporate Operations Coordinator", "Streamline administrative workflows across departments."]
    ],
    universities: [
      ["Rivers State University (RSU)", "Rivers State", "190+", "Moderate"],
      ["Lead City University (LCU)", "Oyo State", "180+", "Moderate"]
    ]
  },
  {
    id: "public-administration",
    name: "Public Administration",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Management / Social Sciences",
    duration: "4 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "High",
    universityCount: "50+ accredited Nigerian Universities",
    shortUnis: "OAU, ABU, UNN, UNIBEN, LASU +45",
    tags: ["Govt", "Economics", "Math/History"],
    summary: "5 O'Level Credits incl. English, Math & Govt.",
    overview: "Public Administration prepares civil service leaders, policy analysts, and nonprofit executives in public budgeting, governance, and administrative law.",
    learn: ["Public Policy Formulation & Evaluation", "Public Finance & Budgeting", "Administrative Law & Governance", "Human Resource Management in the Public Sector"],
    jamb: ["Government", "Economics", "Mathematics, History, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government", "Economics or History", "One other relevant subject"],
    careers: [
      ["Civil Service Administrative Officer", "Formulate and execute programs in federal and state ministries."],
      ["Public Policy & Governance Analyst", "Evaluate public budgets and service delivery for NGOs."],
      ["Nonprofit Operations Director", "Manage donor-funded social impact organizations."]
    ],
    universities: [
      ["Obafemi Awolowo University (OAU)", "Osun State", "215+", "Moderate-High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "205+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "210+", "Moderate-High"]
    ]
  },

  // Medical, Basic Medical & Health Sciences (16)
  {
    id: "audiology",
    name: "Audiology",
    degree: "Bachelor of Audiology (B.Aud.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "8+ accredited Nigerian Universities",
    shortUnis: "FUHSA, UI, UNIMED +5",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Audiology is an allied health discipline specializing in diagnosing hearing and balance disorders and fitting cochlear implants and hearing aids.",
    learn: ["Auditory Anatomy & Acoustics", "Diagnostic Audiometry & Electrophysiology", "Hearing Aid Fitting & Rehabilitation", "Vestibular & Balance Disorders"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Clinical Audiologist", "Diagnose hearing loss and fit assistive devices in hospitals."],
      ["Pediatric Hearing Specialist", "Lead newborn hearing screening and speech rehab teams."],
      ["Occupational Hearing Consultant", "Design workplace noise protection programs for industries."]
    ],
    universities: [
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "210+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "220+", "Moderate-High"]
    ]
  },
  {
    id: "dental-technology",
    name: "Dental Technology",
    degree: "Bachelor of Dental Technology (B.DT.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "Moderate-High",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "FUTO, UNIMED, FUHSA +7",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Dental Technology focuses on designing and fabricating crowns, bridges, orthodontic appliances, dentures, and maxillofacial prostheses.",
    learn: ["Dental Materials & Prosthodontics", "Fixed & Removable Denture Fabrication", "Orthodontic & Maxillofacial Appliances", "Digital CAD/CAM Dental Lab Design"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Registered Dental Technologist", "Fabricate precision dental prostheses for dental clinics."],
      ["CAD/CAM Dental Lab Specialist", "Use 3D scanning and printing for custom crowns and aligners."],
      ["Dental Equipment & Materials Specialist", "Manage commercial dental laboratory operations."]
    ],
    universities: [
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "210+", "Moderate-High"],
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "205+", "Moderate"]
    ]
  },
  {
    id: "dentistry",
    name: "Dentistry and Dental Surgery",
    degree: "Bachelor of Dental Surgery (BDS)",
    faculty: "Faculty of Medical Sciences",
    duration: "6 Years Duration",
    cutoff: "260 - 290 (JAMB)",
    demand: "Very High",
    universityCount: "18+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, UNIBEN, UNN +13",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits in 1 sitting incl. Bio, Phys & Chem.",
    overview: "Dentistry and Dental Surgery trains clinical doctors in oral health, restorative dentistry, orthodontics, oral pathology, and maxillofacial surgery.",
    learn: ["Oral Anatomy & Dental Pathology", "Restorative Dentistry & Endodontics", "Oral & Maxillofacial Surgery", "Orthodontics & Pediatric Dentistry"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Dental Surgeon", "Diagnose and treat dental caries, gum disease, and oral trauma."],
      ["Orthodontist / Cosmetic Dentist", "Correct jaw alignment and restore dental aesthetics."],
      ["Oral & Maxillofacial Specialist", "Perform complex reconstructive facial surgeries."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "270+", "Very High"],
      ["University of Lagos (UNILAG)", "Lagos State", "270+", "Very High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "265+", "Very High"]
    ]
  },
  {
    id: "environmental-health-science",
    name: "Environmental Health Science",
    degree: "Bachelor of Environmental Health Science (B.EHS.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "FUTO, UNN, FUHSA, UNIMED +16",
    tags: ["Biology", "Chemistry", "Physics"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Environmental Health Science prevents disease by regulating sanitation, food hygiene, vector control, air/water quality, and occupational safety.",
    learn: ["Sanitation & Vector Control", "Food Hygiene & Water Quality Monitoring", "Occupational Health & Toxicology", "Environmental Health Law & Inspection"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Environmental Health Officer", "Enforce public sanitation and food safety regulations."],
      ["HSE & Occupational Hygiene Specialist", "Protect workers from chemical and biological hazards."],
      ["Port & Border Health Inspector", "Monitor disease vectors and quarantine compliance."]
    ],
    universities: [
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "210+", "Moderate-High"],
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "200+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "205+", "Moderate"]
    ]
  },
  {
    id: "health-education",
    name: "Health Education",
    degree: "B.Sc. (Ed.) / B.Ed. Health Education",
    faculty: "Faculty of Education / Allied Health",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNN, UNIBEN +30",
    tags: ["Biology", "Chemistry/Phys", "Health Sci"],
    summary: "5 O'Level Credits incl. English, Math & Biology.",
    overview: "Health Education trains community wellness advocates and school health educators in disease prevention, nutrition education, and behavioral health promotion.",
    learn: ["Community & School Health Promotion", "Preventive Epidemiology & Hygiene", "Nutrition & Reproductive Health Education", "Health Communication Campaigns"],
    jamb: ["Biology", "Chemistry or Physics", "Mathematics or Economics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry or Health Science", "One other relevant subject"],
    careers: [
      ["Community Health Educator", "Lead immunization, hygiene, and wellness campaigns for NGOs."],
      ["School Health & PE Teacher", "Teach health science and wellness in schools."],
      ["Corporate Wellness Coordinator", "Design employee health screening and fitness programs."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "190+", "Moderate"]
    ]
  },
  {
    id: "health-information-management",
    name: "Health Information Management",
    degree: "Bachelor of Health Information Management (B.HIM.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "4 - 5 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "FUHSA, UNIMED, ABUAD +12",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Health Information Management combines medical coding, electronic health records (EHR), hospital data analytics, and patient privacy governance.",
    learn: ["Electronic Health Records (EHR) Systems", "Medical Coding (ICD) & Classification", "Hospital Statistics & Health Informatics", "Healthcare Data Privacy & Governance"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Health Information Manager", "Manage digital patient records in teaching and private hospitals."],
      ["Clinical Data & Coding Specialist", "Handle HMO billing, medical coding, and insurance audits."],
      ["Health Informatics Analyst", "Analyze hospital disease trends and care metrics."]
    ],
    universities: [
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "205+", "Moderate"],
      ["University of Medical Sciences (UNIMED)", "Ondo State", "205+", "Moderate"]
    ]
  },
  {
    id: "human-physiology",
    name: "Human Physiology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Basic Medical Sciences",
    duration: "4 Years Duration",
    cutoff: "200 - 235 (JAMB)",
    demand: "Moderate-High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, ABU, UNICAL +35",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Human Physiology studies how organ systems—cardiovascular, respiratory, nervous, and endocrine—function normally and adapt to exercise, stress, and disease.",
    learn: ["Neurophysiology & Endocrinology", "Cardiovascular & Respiratory Physiology", "Renal, Gastrointestinal & Exercise Physiology", "Experimental & Clinical Physiology Lab"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Clinical Physiologist / Technician", "Operate ECG, spirometry, and neuro-diagnostic tests."],
      ["Biomedical & Pharma Researcher", "Investigate disease mechanisms and drug safety."],
      ["Sports & Exercise Physiologist", "Optimize athletic performance and cardiac rehabilitation."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "220+", "Moderate-High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "205+", "Moderate"]
    ]
  },
  {
    id: "medical-biochemistry",
    name: "Medical Biochemistry",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Basic Medical Sciences",
    duration: "4 Years Duration",
    cutoff: "205 - 240 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNIBEN, LAUTECH, UNICAL, UNN +20",
    tags: ["Biology", "Chemistry", "Physics"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Medical Biochemistry explores the molecular basis of human diseases, clinical enzymology, genetics, and diagnostic biomarkers in medicine.",
    learn: ["Clinical Enzymology & Metabolic Disorders", "Molecular Genetics & Diagnostics", "Immunochemistry & Oncology Markers", "Toxicology & Drug Metabolism"],
    jamb: ["Biology", "Chemistry", "Physics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Clinical Research Biochemist", "Develop molecular diagnostics and therapeutic biomarkers."],
      ["Pharmaceutical Quality Scientist", "Ensure drug purity and bioequivalence in pharma labs."],
      ["Academic / Medical Lecturer", "Teach basic medical sciences and lead lab research."]
    ],
    universities: [
      ["University of Benin (UNIBEN)", "Edo State", "220+", "Moderate-High"],
      ["University of Calabar (UNICAL)", "Cross River State", "205+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "medical-radiography",
    name: "Medical Radiography",
    degree: "Bachelor of Radiography (B.Rad.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "235 - 270 (JAMB)",
    demand: "Very High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNN, BUK, UNICAL, FUHSA +15",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Medical Radiography trains specialists in diagnostic X-ray, CT scan, MRI, ultrasound imaging, and radiation therapy for accurate clinical diagnosis.",
    learn: ["Diagnostic X-Ray, CT & MRI Imaging", "Obstetric & General Ultrasonography", "Radiation Protection & Radiobiology", "Radiotherapy & Oncology Imaging"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Diagnostic Radiographer / Sonographer", "Perform MRI, CT, X-ray, and ultrasound scans in hospitals."],
      ["Radiation Therapy Technologist", "Deliver precision oncology radiation treatments."],
      ["Medical Imaging Applications Specialist", "Train clinicians on GE, Siemens, and Philips scanners."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "255+", "Very High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "250+", "Very High"],
      ["Bayero University Kano (BUK)", "Kano State", "240+", "High"]
    ]
  },
  {
    id: "nutrition-dietetics",
    name: "Human Nutrition and Dietetics",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Allied Health / Agriculture",
    duration: "4 - 5 Years Duration",
    cutoff: "200 - 240 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UI, UNN, FUNAAB, FUHSA +20",
    tags: ["Biology", "Chemistry", "Physics/Agric"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Human Nutrition and Dietetics prepares clinical dietitians and public-health nutritionists to manage therapeutic diets, maternal nutrition, and food fortification.",
    learn: ["Clinical Dietetics & Medical Nutrition Therapy", "Community & Maternal-Child Nutrition", "Food Chemistry & Nutrient Metabolism", "Public Health Nutrition Policy"],
    jamb: ["Biology", "Chemistry", "Physics or Agricultural Science"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics or Agricultural Science"],
    careers: [
      ["Registered Clinical Dietitian", "Design therapeutic meal plans for diabetes and hospital patients."],
      ["Public Health Nutritionist", "Lead malnutrition intervention programs with UNICEF and NGOs."],
      ["Wellness & Sports Nutrition Consultant", "Advise athletes, food brands, and wellness clinics."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "225+", "High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "215+", "Moderate-High"],
      ["Federal University of Agriculture, Abeokuta (FUNAAB)", "Ogun State", "205+", "Moderate"]
    ]
  },
  {
    id: "occupational-therapy",
    name: "Occupational Therapy",
    degree: "Bachelor of Occupational Therapy (B.OT.)",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "210 - 245 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "6+ accredited Nigerian Universities",
    shortUnis: "OAU, UNIMED, FUHSA +3",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Occupational Therapy enables patients recovering from stroke, developmental delays, or workplace injuries to regain independence in daily living and work.",
    learn: ["Pediatric & Neuro-Developmental Rehab", "Activities of Daily Living (ADL) Training", "Ergonomics & Assistive Devices", "Mental Health & Hand Rehabilitation"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Clinical Occupational Therapist", "Support stroke, autism, and trauma recovery in hospitals."],
      ["Pediatric & School Rehab Specialist", "Help children with sensory and motor challenges thrive."],
      ["Workplace Ergonomics Consultant", "Adapt workplaces for injury prevention and accessibility."]
    ],
    universities: [
      ["Obafemi Awolowo University (OAU)", "Osun State", "225+", "High"],
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "optometry",
    name: "Optometry",
    degree: "Doctor of Optometry (O.D.)",
    faculty: "Faculty of Allied Health / Life Sciences",
    duration: "6 Years Duration",
    cutoff: "230 - 265 (JAMB)",
    demand: "Very High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNIBEN, FUTO, UNILORIN, BUK +8",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Optometry trains primary eye-care doctors in vision refraction, ocular disease diagnosis, contact lens fitting, and community blindness prevention.",
    learn: ["Ocular Anatomy & Visual Optics", "Clinical Refraction & Contact Lenses", "Glaucoma & Retinal Disease Screening", "Pediatric & Low-Vision Optometry"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Doctor of Optometry (Optometrist)", "Conduct eye exams, prescribe lenses, and manage eye infections."],
      ["Vision Care Clinic Director", "Operate independent eye-care and optical practices."],
      ["Public Health Eye-Care Specialist", "Lead cataract and glaucoma screening outreach."]
    ],
    universities: [
      ["University of Benin (UNIBEN)", "Edo State", "250+", "Very High"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "240+", "High"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "245+", "High"]
    ]
  },
  {
    id: "pharmacology",
    name: "Pharmacology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Basic Medical / Pharmacy",
    duration: "4 Years Duration",
    cutoff: "215 - 250 (JAMB)",
    demand: "High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, UNICAL, UNIPORT +16",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Pharmacology investigates how drugs interact with biological systems, covering drug discovery, toxicology, clinical trials, and therapeutic efficacy.",
    learn: ["Pharmacokinetics & Pharmacodynamics", "Toxicology & Drug Safety Testing", "Natural Products & Ethnopharmacology", "Clinical Trials & Regulatory Science"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Pharmacological Researcher", "Test new therapeutic compounds and herbal medicines."],
      ["Clinical Research Associate", "Coordinate clinical trials for pharmaceutical firms."],
      ["Toxicology & Regulatory Specialist", "Assess drug safety profiles for health regulators."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "240+", "High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "230+", "High"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "220+", "Moderate-High"]
    ]
  },
  {
    id: "prosthetics-orthotics",
    name: "Prosthetics and Orthotics",
    degree: "B.Tech. / B.PO. Prosthetics & Orthotics",
    faculty: "Faculty of Allied Health Sciences",
    duration: "5 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "6+ accredited Nigerian Universities",
    shortUnis: "FUTO, UNIMED +4",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Prosthetics and Orthotics blends biomechanics and clinical rehabilitation to design, fabricate, and fit artificial limbs and orthopedic braces.",
    learn: ["Lower & Upper Limb Prosthetics", "Spinal & Orthopedic Orthotics", "Clinical Gait Analysis & Biomechanics", "3D Printed Prosthetic Materials"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Certified Prosthetist & Orthotist", "Design custom artificial limbs and braces in rehab centers."],
      ["Biomechanics Rehabilitation Specialist", "Work alongside orthopedic surgeons and physiotherapists."],
      ["Assistive Tech Entrepreneur", "Develop affordable, locally fabricated prosthetics."]
    ],
    universities: [
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "205+", "Moderate-High"],
      ["University of Medical Sciences (UNIMED)", "Ondo State", "200+", "Moderate"]
    ]
  },
  {
    id: "speech-therapy",
    name: "Speech Therapy",
    degree: "Bachelor of Speech-Language Therapy",
    faculty: "Faculty of Allied Health / Education",
    duration: "4 - 5 Years Duration",
    cutoff: "195 - 230 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "8+ accredited Nigerian Universities",
    shortUnis: "UI, FUHSA, UNILAG +5",
    tags: ["Biology", "Chemistry/Lit", "Physics/Govt"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Speech Therapy trains clinicians to assess and treat speech, language, fluency, voice, and swallowing disorders across children and adults.",
    learn: ["Phonetics & Speech Science", "Pediatric Language & Fluency Disorders", "Neurogenic Communication & Swallowing Rehab", "Augmentative & Alternative Communication"],
    jamb: ["Biology", "Chemistry", "Physics or Literature in English"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics or Literature in English"],
    careers: [
      ["Speech-Language Pathologist", "Treat stammering, aphasia, and childhood speech delays."],
      ["Inclusive Education Clinician", "Support neurodivergent learners in specialist schools."],
      ["Stroke Rehabilitation Therapist", "Help post-stroke patients recover speech and swallowing."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate-High"],
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "200+", "Moderate"]
    ]
  },
  {
    id: "veterinary-medicine",
    name: "Veterinary Medicine",
    degree: "Doctor of Veterinary Medicine (DVM)",
    faculty: "Faculty of Veterinary Medicine",
    duration: "6 Years Duration",
    cutoff: "225 - 260 (JAMB)",
    demand: "High",
    universityCount: "14+ accredited Nigerian Universities",
    shortUnis: "UI, ABU, UNN, FUNAAB, UNIMAID +9",
    tags: ["Biology", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Veterinary Medicine trains animal doctors in livestock and companion-animal surgery, zoonotic disease control, meat inspection, and wildlife health.",
    learn: ["Veterinary Anatomy, Pathology & Surgery", "Livestock Herd Health & Preventive Medicine", "Zoonoses & One Health Epidemiology", "Veterinary Pharmacology & Food Safety"],
    jamb: ["Biology", "Physics", "Chemistry"],
    olevel: ["English Language", "Mathematics", "Biology", "Physics", "Chemistry"],
    careers: [
      ["Veterinary Doctor / Surgeon", "Treat companion pets, poultry, and commercial livestock."],
      ["One Health & Zoonotic Epidemiologist", "Prevent animal-to-human disease outbreaks."],
      ["Agro-Pharma & Meat Safety Inspector", "Lead veterinary vaccine development and abattoir safety."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "245+", "High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "230+", "High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "235+", "High"]
    ]
  },

  // Sciences (14)
  {
    id: "applied-geophysics",
    name: "Applied Geophysics",
    degree: "B.Sc. / B.Tech. Applied Geophysics",
    faculty: "Faculty of Sciences",
    duration: "4 - 5 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, OAU, FUTA, UNIZIK +20",
    tags: ["Math", "Physics", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Applied Geophysics uses seismic, gravity, magnetic, and electrical surveys to locate groundwater, solid minerals, oil reservoirs, and safe building foundations.",
    learn: ["Seismic Reflection & Refraction", "Electrical Resistivity & Groundwater Exploration", "Gravity & Magnetic Mineral Surveying", "Geotechnical Site Investigation"],
    jamb: ["Physics", "Mathematics", "Chemistry or Geography"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Geography"],
    careers: [
      ["Exploration Geophysicist", "Map subsurface oil, gas, and solid mineral deposits."],
      ["Hydrogeophysicist", "Locate sustainable borehole aquifers for communities and industries."],
      ["Engineering Site Geophysicist", "Assess soil bedrock stability before bridge and dam builds."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "220+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "210+", "Moderate"],
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "205+", "Moderate"]
    ]
  },
  {
    id: "biotechnology",
    name: "Biotechnology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "205 - 245 (JAMB)",
    demand: "Very High",
    universityCount: "20+ accredited Nigerian Universities",
    shortUnis: "FUTA, FUTO, UNN, COVENANT +16",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Biotechnology harnesses genetic engineering, microbial fermentation, bioinformatics, and molecular diagnostics for medicine, agriculture, and industry.",
    learn: ["Recombinant DNA & Genetic Engineering", "Bioinformatics & Genomics", "Industrial Bioprocessing & Vaccines", "Agricultural & Environmental Biotech"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Molecular Biologist / Geneticist", "Conduct genomics and PCR diagnostic research."],
      ["Bioprocess & Vaccine Scientist", "Scale biotech manufacturing of biologics and enzymes."],
      ["Bioinformatics Analyst", "Analyze genomic sequences using Python and R."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "220+", "Moderate-High"],
      ["Federal University of Technology, Owerri (FUTO)", "Imo State", "215+", "Moderate-High"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "botany",
    name: "Botany",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, ABU, UNN +35",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Botany studies plant biology, medicinal phytochemistry, plant pathology, taxonomy, and ecosystem conservation.",
    learn: ["Plant Physiology & Taxonomy", "Medicinal Plants & Phytochemistry", "Plant Pathology & Mycology", "Conservation Ecology & Herbarium Science"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Plant & Phytomedicine Researcher", "Screen Nigerian medicinal plants for pharmaceutical compounds."],
      ["Conservation Botanist", "Preserve endangered plant biodiversity and botanical gardens."],
      ["Plant Health Specialist", "Diagnose crop diseases for agricultural agencies."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "190+", "Moderate"]
    ]
  },
  {
    id: "cell-biology-genetics",
    name: "Cell Biology and Genetics",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "205 - 240 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNN +9",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Cell Biology and Genetics investigates DNA inheritance, cytogenetics, stem cell biology, and genetic disease screening.",
    learn: ["Molecular & Mendelian Genetics", "Cellular Physiology & Immunology", "Cytogenetics & Forensic DNA Typing", "Genomic Sequencing & Bioinformatics"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Forensic DNA Analyst", "Perform paternity, legal, and forensic genetic testing."],
      ["Clinical Cytogeneticist", "Screen inherited genetic disorders in fertility and IVF labs."],
      ["Biomedical Genetics Researcher", "Study gene therapy and infectious disease genetics."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "High"],
      ["University of Ibadan (UI)", "Oyo State", "215+", "Moderate-High"]
    ]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 225 (JAMB)",
    demand: "High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, ABU, UNN +55",
    tags: ["Chemistry", "Math", "Physics"],
    summary: "5 O'Level Credits incl. English, Math, Chem & Physics.",
    overview: "Chemistry studies the composition, synthesis, and reactions of matter—powering pharmaceuticals, petrochemicals, cosmetics, and materials testing.",
    learn: ["Organic & Synthetic Chemistry", "Analytical Spectroscopy & Chromatography", "Physical & Inorganic Chemistry", "Environmental & Polymer Chemistry"],
    jamb: ["Chemistry", "Physics", "Mathematics or Biology"],
    olevel: ["English Language", "Mathematics", "Chemistry", "Physics", "Biology"],
    careers: [
      ["Analytical & Quality Control Chemist", "Verify product purity in pharma, oil, and FMCG labs."],
      ["Formulation Scientist", "Develop cosmetics, coatings, and household chemicals."],
      ["Forensic & Environmental Chemist", "Test water, soil, and toxicological samples."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "205+", "Moderate"]
    ]
  },
  {
    id: "ecology-environmental-biology",
    name: "Ecology and Environmental Biology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate-High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNIPORT, UNICAL +20",
    tags: ["Biology", "Chemistry", "Physics/Geo"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Ecology and Environmental Biology studies ecosystems, biodiversity, wetland conservation, and bioremediation of oil and industrial pollution.",
    learn: ["Terrestrial & Aquatic Ecology", "Bioremediation & Pollution Biology", "Conservation Biology & Climate Impact", "Environmental Impact Assessment"],
    jamb: ["Biology", "Chemistry", "Physics, Mathematics, or Geography"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics or Geography"],
    careers: [
      ["Environmental Biologist", "Monitor ecosystem health and oil-spill bioremediation."],
      ["Biodiversity Conservationist", "Protect endangered habitats and wildlife corridors."],
      ["HSE & Sustainability Analyst", "Manage ecological compliance for energy and infrastructure firms."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "190+", "Moderate"]
    ]
  },
  {
    id: "forensic-science",
    name: "Forensic Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "205 - 245 (JAMB)",
    demand: "High (Specialist)",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "UNIMED, FUHSA, NOUN +7",
    tags: ["Biology", "Chemistry", "Physics"],
    summary: "5 O'Level Credits incl. English, Math, Bio, Phys & Chem.",
    overview: "Forensic Science applies biology, chemistry, toxicology, and digital analysis to examine physical evidence for criminal and civil investigations.",
    learn: ["Forensic Toxicology & Drug Analysis", "DNA Profiling & Serology", "Trace Evidence & Ballistics Basics", "Digital Forensics & Chain of Custody"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Forensic Laboratory Scientist", "Analyze biological, chemical, and trace crime-scene evidence."],
      ["Forensic Toxicologist", "Screen post-mortem and workplace samples for toxins."],
      ["Crime Scene Investigator", "Document physical evidence for law enforcement agencies."]
    ],
    universities: [
      ["University of Medical Sciences (UNIMED)", "Ondo State", "215+", "Moderate-High"],
      ["Federal University of Health Sciences, Azare (FUHSA)", "Bauchi State", "210+", "Moderate-High"]
    ]
  },
  {
    id: "geology",
    name: "Geology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, UNN, UNIBEN +35",
    tags: ["Physics", "Chemistry", "Math/Bio/Geo"],
    summary: "5 O'Level Credits incl. English, Math, Phys & Chem.",
    overview: "Geology explores Earth's crust, petroleum basins, solid mineral deposits, hydrogeology, and engineering rock mechanics.",
    learn: ["Mineralogy, Petrology & Structural Geology", "Petroleum & Sedimentary Basin Geology", "Hydrogeology & Water Exploration", "Solid Mineral Exploration & GIS Mapping"],
    jamb: ["Chemistry", "Physics", "Mathematics, Biology, or Geography"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology or Geography"],
    careers: [
      ["Petroleum / Exploration Geologist", "Evaluate oil, gas, and solid mineral prospects."],
      ["Hydrogeologist", "Site deep industrial and municipal water boreholes."],
      ["Engineering Geologist", "Assess bedrock and slope stability for civil infrastructure."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "215+", "Moderate-High"],
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "210+", "Moderate"]
    ]
  },
  {
    id: "marine-biology",
    name: "Marine Biology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "Moderate-High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UNICAL, UNIPORT +9",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Marine Biology examines ocean and coastal ecosystems, estuarine fisheries, marine conservation, and offshore environmental impact monitoring.",
    learn: ["Marine Ecology & Oceanography", "Estuarine & Mangrove Conservation", "Fisheries Biology & Aquaculture", "Coastal Pollution & Biomonitoring"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Marine & Coastal Ecologist", "Monitor coastal erosion, mangroves, and marine life."],
      ["Offshore Environmental Consultant", "Conduct marine EIA surveys for shipping and offshore rigs."],
      ["Aquaculture & Blue-Economy Specialist", "Support sustainable mariculture and fisheries."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "210+", "Moderate"],
      ["University of Calabar (UNICAL)", "Cross River State", "190+", "Moderate"],
      ["University of Port Harcourt (UNIPORT)", "Rivers State", "195+", "Moderate"]
    ]
  },
  {
    id: "mathematics",
    name: "Mathematics",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "190 - 235 (JAMB)",
    demand: "Very High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, ABU, UNN +55",
    tags: ["Math", "Physics", "Chemistry/Economics"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Mathematics builds rigorous analytical, algorithmic, and quantitative modeling skills foundational to AI, cryptography, quantitative finance, and data science.",
    learn: ["Real & Complex Analysis", "Linear Algebra & Differential Equations", "Numerical Computing & Optimization", "Probability, Cryptography & Modelling"],
    jamb: ["Mathematics", "Physics", "Chemistry, Economics, or Biology"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry or Economics", "One other science subject"],
    careers: [
      ["Quantitative Analyst / Data Scientist", "Build risk, pricing, and machine-learning models."],
      ["Software & Cryptography Engineer", "Design secure algorithms and financial systems."],
      ["Operations Research Specialist", "Optimize telecom, logistics, and energy networks."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "215+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "210+", "Moderate"]
    ]
  },
  {
    id: "meteorology-climate-science",
    name: "Meteorology and Climate Science",
    degree: "B.Sc. / B.Tech. Meteorology",
    faculty: "Faculty of Sciences / Earth Sciences",
    duration: "4 - 5 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "Moderate-High",
    universityCount: "10+ accredited Nigerian Universities",
    shortUnis: "FUTA, FUTMINNA, UNILAG +7",
    tags: ["Math", "Physics", "Geography/Chem"],
    summary: "5 O'Level Credits incl. English, Math & Physics.",
    overview: "Meteorology and Climate Science studies atmospheric physics, weather forecasting for aviation and agriculture, and long-term climate change modeling.",
    learn: ["Atmospheric Thermodynamics & Dynamics", "Synoptic Weather Forecasting & Radar", "Aviation & Agricultural Meteorology", "Climate Change Modelling & Risk"],
    jamb: ["Physics", "Mathematics", "Geography or Chemistry"],
    olevel: ["English Language", "Mathematics", "Physics", "Geography or Chemistry", "One other science subject"],
    careers: [
      ["Meteorologist / Weather Forecaster", "Provide aviation and marine weather forecasts at NiMet."],
      ["Climate Risk & Agri-Tech Analyst", "Deliver seasonal rainfall predictions for farmers and insurers."],
      ["Renewable Energy Resource Analyst", "Model solar and wind energy yields across regions."]
    ],
    universities: [
      ["Federal University of Technology, Akure (FUTA)", "Ondo State", "200+", "Moderate"],
      ["Federal University of Technology, Minna (FUTMINNA)", "Niger State", "195+", "Moderate"]
    ]
  },
  {
    id: "physics",
    name: "Physics",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 225 (JAMB)",
    demand: "High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, ABU, UNN +55",
    tags: ["Physics", "Math", "Chemistry"],
    summary: "5 O'Level Credits incl. English, Math, Physics & Chem.",
    overview: "Physics investigates mechanics, electromagnetism, quantum physics, solar energy, and medical/radiation physics—underpinning modern engineering and clean tech.",
    learn: ["Classical & Quantum Mechanics", "Electromagnetism & Solid-State Physics", "Electronics, Solar & Renewable Energy", "Radiation & Computational Physics"],
    jamb: ["Physics", "Mathematics", "Chemistry or Biology"],
    olevel: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology"],
    careers: [
      ["Renewable & Solar Energy Specialist", "Design photovoltaic and clean-energy systems."],
      ["Medical Physicist", "Calibrate hospital radiotherapy and diagnostic imaging systems."],
      ["Data & Quantitative Simulation Analyst", "Apply computational modeling in tech and finance."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "205+", "Moderate"]
    ]
  },
  {
    id: "plant-biology",
    name: "Plant Biology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILORIN, OAU, ABU, UNIBEN +20",
    tags: ["Biology", "Chemistry", "Physics/Agric"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Plant Biology focuses on plant genetics, tissue culture, biotechnology, ethnobotany, and sustainable plant-based food and medicine production.",
    learn: ["Plant Genetics & Tissue Culture", "Ethnobotany & Herbal Bioactives", "Plant Ecology & Conservation", "Plant Biotechnology & Crop Resilience"],
    jamb: ["Biology", "Chemistry", "Physics, Mathematics, or Agricultural Science"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics or Agricultural Science"],
    careers: [
      ["Plant Tissue Culture Specialist", "Propagate disease-free seedlings for commercial nurseries."],
      ["Phytochemical & Herbal Researcher", "Investigate medicinal plant compounds."],
      ["Environmental Conservationist", "Manage ecological restoration and forestry projects."]
    ],
    universities: [
      ["University of Ilorin (UNILORIN)", "Kwara State", "195+", "Moderate"],
      ["University of Benin (UNIBEN)", "Edo State", "190+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "zoology",
    name: "Zoology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Sciences",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "40+ accredited Nigerian Universities",
    shortUnis: "UI, UNILAG, OAU, UNN, UNILORIN +35",
    tags: ["Biology", "Chemistry", "Physics/Math"],
    summary: "5 O'Level Credits incl. English, Math, Bio & Chem.",
    overview: "Zoology studies animal biology, entomology, parasitology, wildlife conservation, and vector control relevant to agriculture and public health.",
    learn: ["Vertebrate & Invertebrate Zoology", "Entomology & Pest Vector Control", "Parasitology & Animal Ecology", "Wildlife Conservation & Fisheries"],
    jamb: ["Biology", "Chemistry", "Physics or Mathematics"],
    olevel: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics"],
    careers: [
      ["Parasitologist / Vector Control Officer", "Lead malaria and vector-borne disease research."],
      ["Wildlife Conservation Biologist", "Monitor endangered fauna in national parks."],
      ["Agricultural Entomologist", "Develop biological pest control for farms."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Lagos (UNILAG)", "Lagos State", "200+", "Moderate"],
      ["University of Ilorin (UNILORIN)", "Kwara State", "190+", "Moderate"]
    ]
  },

  // Social Sciences (10)
  {
    id: "demography-social-statistics",
    name: "Demography and Social Statistics",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "High",
    universityCount: "12+ accredited Nigerian Universities",
    shortUnis: "OAU, COVENANT, UNILAG +9",
    tags: ["Math", "Economics", "Geography/Govt"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Demography and Social Statistics trains population data scientists who analyze fertility, migration, census data, public health surveys, and consumer demographics.",
    learn: ["Population Analysis & Actuarial Demography", "Survey Design & Social Statistics", "Epidemiological & Census Analytics", "Migration & Urbanization Policy"],
    jamb: ["Mathematics", "Economics", "Geography, Government, or Biology"],
    olevel: ["English Language", "Mathematics", "Economics", "Geography or Government", "One other Social Science subject"],
    careers: [
      ["Demographic & Survey Data Analyst", "Lead national health, census, and market surveys."],
      ["Public Health Statistician", "Support UNICEF, WHO, and NGO population programs."],
      ["Consumer Insights Researcher", "Analyze market demographics for telecoms and FMCG."]
    ],
    universities: [
      ["Obafemi Awolowo University (OAU)", "Osun State", "205+", "Moderate"],
      ["Covenant University (CU)", "Ogun State", "200+", "Moderate"]
    ]
  },
  {
    id: "development-studies",
    name: "Development Studies",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "UI, UNN, ABU, BUK +11",
    tags: ["Economics", "Govt/History", "Geography/Math"],
    summary: "5 O'Level Credits incl. English, Math & Economics.",
    overview: "Development Studies explores poverty alleviation, sustainable economic growth, gender equity, NGO program evaluation, and African development policy.",
    learn: ["Theories of Economic & Social Development", "Monitoring & Evaluation (M&E)", "Sustainable Development Goals (SDGs)", "Project Finance & Donor Reporting"],
    jamb: ["Economics", "Government or History", "Mathematics, Geography, or Literature"],
    olevel: ["English Language", "Mathematics", "Economics", "Government or Geography", "One other Social Science/Arts subject"],
    careers: [
      ["Monitoring & Evaluation (M&E) Specialist", "Measure impact for World Bank, USAID, and NGO projects."],
      ["Development & Policy Analyst", "Design poverty-reduction and youth-empowerment initiatives."],
      ["CSR & Sustainability Coordinator", "Manage corporate social impact investments."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "195+", "Moderate"],
      ["Bayero University Kano (BUK)", "Kano State", "195+", "Moderate"]
    ]
  },
  {
    id: "international-relations",
    name: "International Relations",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "215 - 255 (JAMB)",
    demand: "Very High",
    universityCount: "30+ accredited Nigerian Universities",
    shortUnis: "OAU, COVENANT, UNILAG, ABU +25",
    tags: ["Govt", "Economics", "History/Lit-in-Eng"],
    summary: "5 O'Level Credits incl. English, Math & Govt.",
    overview: "International Relations examines global politics, international law, trade diplomacy, ECOWAS/AU integration, and multinational corporate strategy.",
    learn: ["International Law & Diplomacy", "Global Political Economy & Trade", "Foreign Policy & Security Studies", "International Organizations (UN, AU, ECOWAS)"],
    jamb: ["Government", "Economics", "History, Literature in English, or French"],
    olevel: ["English Language", "Mathematics", "Government or History", "Economics", "Literature in English or French"],
    careers: [
      ["Diplomat & Foreign Service Officer", "Represent national interests in embassies and global summits."],
      ["International Trade & Policy Advisor", "Guide cross-border business and AfCFTA trade strategy."],
      ["Global NGO & Advocacy Specialist", "Coordinate international humanitarian and policy campaigns."]
    ],
    universities: [
      ["Obafemi Awolowo University (OAU)", "Osun State", "240+", "High"],
      ["Covenant University (CU)", "Ogun State", "225+", "High"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "220+", "Moderate-High"]
    ]
  },
  {
    id: "library-information-science",
    name: "Library and Information Science",
    degree: "B.LIS / B.Sc. / B.Tech.",
    faculty: "Faculty of Social Sciences / Education",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate-High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UI, UNN, ABU, BUK, UNILORIN +30",
    tags: ["Lit-in-Eng", "Govt/History", "Economics/Math"],
    summary: "5 O'Level Credits incl. English & 4 relevant subjects.",
    overview: "Library and Information Science trains knowledge architects in digital archiving, metadata curation, database systems, and information literacy.",
    learn: ["Digital Libraries & Knowledge Management", "Metadata, Cataloguing & Archiving", "Information Retrieval & Database Systems", "Copyright Law & Research Support"],
    jamb: ["Literature in English or Government", "Economics or History", "Mathematics, Biology, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Two Arts or Social Science subjects", "One other relevant subject"],
    careers: [
      ["Digital Archivist & Knowledge Manager", "Organize corporate, legal, and media digital repositories."],
      ["Academic / Law Librarian", "Support university, medical, or law-firm research teams."],
      ["Information Governance Specialist", "Manage enterprise data classification and compliance."]
    ],
    universities: [
      ["University of Ibadan (UI)", "Oyo State", "195+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "190+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "local-government-studies",
    name: "Local Government Studies",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences / Admin",
    duration: "4 Years Duration",
    cutoff: "180 - 210 (JAMB)",
    demand: "Moderate",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "OAU, ABU, UNN +12",
    tags: ["Govt", "Economics", "History/Math"],
    summary: "5 O'Level Credits incl. English, Math & Govt.",
    overview: "Local Government Studies focuses on grassroots governance, municipal budgeting, rural infrastructure administration, and intergovernmental fiscal relations.",
    learn: ["Grassroots Governance & Decentralization", "Municipal Finance & Revenue Administration", "Rural & Community Development", "Intergovernmental Relations in Nigeria"],
    jamb: ["Government", "Economics", "History, Geography, or Mathematics"],
    olevel: ["English Language", "Mathematics", "Government", "Economics or History", "One other relevant subject"],
    careers: [
      ["Local Government Administrator", "Manage municipal services, sanitation, and local budgets."],
      ["Community Development Officer", "Coordinate grassroots infrastructure and civic programs."],
      ["Civic & Governance Researcher", "Advise on decentralization and fiscal accountability."]
    ],
    universities: [
      ["Obafemi Awolowo University (OAU)", "Osun State", "195+", "Moderate"],
      ["Ahmadu Bello University (ABU)", "Kaduna State", "185+", "Moderate"]
    ]
  },
  {
    id: "political-science",
    name: "Political Science",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "200 - 245 (JAMB)",
    demand: "High",
    universityCount: "60+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, UNN, ABU +55",
    tags: ["Govt", "Economics", "History/Lit"],
    summary: "5 O'Level Credits incl. English, Math & Govt.",
    overview: "Political Science studies Nigerian and comparative politics, public policy, constitutional governance, elections, and political economy.",
    learn: ["Nigerian Government & Constitutional Politics", "Comparative Politics & Political Theory", "Public Policy & Electoral Systems", "International Political Economy"],
    jamb: ["Government or History", "Economics", "Literature in English, Geography, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government or History", "Economics", "One other Arts/Social Science subject"],
    careers: [
      ["Public Policy & Legislative Analyst", "Draft policy briefs for lawmakers, ministries, and NGOs."],
      ["Political Risk & Corporate Affairs Lead", "Advise multinationals on regulatory and policy shifts."],
      ["Political Journalist / Strategist", "Analyze governance, elections, and civic campaigns."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "235+", "High"],
      ["University of Ibadan (UI)", "Oyo State", "225+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "220+", "Moderate-High"]
    ]
  },
  {
    id: "psychology",
    name: "Psychology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "205 - 245 (JAMB)",
    demand: "High",
    universityCount: "35+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, UNN, COVENANT +30",
    tags: ["Biology", "Govt/Econs", "Lit-in-Eng/Math"],
    summary: "5 O'Level Credits incl. English, Math & Biology.",
    overview: "Psychology scientifically examines human cognition, mental health, organizational behavior, UX research, and clinical behavioral interventions.",
    learn: ["Cognitive, Developmental & Social Psychology", "Clinical & Abnormal Psychology", "Industrial-Organizational Psychology", "Psychometrics & Research Methods"],
    jamb: ["Biology", "Government or Economics", "Mathematics, Literature in English, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Biology", "Economics or Government", "One other Social Science/Arts subject"],
    careers: [
      ["Clinical / Counselling Psychologist", "Support mental health care in hospitals and wellness practices."],
      ["UX Researcher & People Scientist", "Study user behavior for tech products or HR teams."],
      ["Organizational Development Consultant", "Improve leadership, team culture, and workplace wellness."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "235+", "High"],
      ["University of Ibadan (UI)", "Oyo State", "225+", "Moderate-High"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "220+", "Moderate-High"]
    ]
  },
  {
    id: "public-relations-advertising",
    name: "Public Relations and Advertising",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences / Communication",
    duration: "4 Years Duration",
    cutoff: "195 - 235 (JAMB)",
    demand: "High",
    universityCount: "15+ accredited Nigerian Universities",
    shortUnis: "UNILAG, LASU, UNIZIK +12",
    tags: ["Lit-in-Eng", "Govt", "Economics/CRK"],
    summary: "5 O'Level Credits incl. English & Literature.",
    overview: "Public Relations and Advertising specializes in crisis communication, corporate reputation, media buying, creative copywriting, and brand campaigns.",
    learn: ["Strategic Public Relations & Crisis Management", "Advertising Copywriting & Creative Direction", "Media Planning, Buying & Digital PR", "Corporate Communication & Reputation"],
    jamb: ["Literature in English", "Government or History", "Economics, CRK/IRS, or Commerce"],
    olevel: ["English Language", "Literature in English", "Mathematics", "Government or Economics", "One other Arts/Social Science subject"],
    careers: [
      ["PR & Corporate Communications Lead", "Manage media relations and crisis comms for enterprises."],
      ["Advertising Account & Media Strategist", "Plan omnichannel campaigns for creative agencies."],
      ["Brand Spokesperson & Content Lead", "Shape public perception for tech, finance, and public brands."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "230+", "High"],
      ["Lagos State University (LASU)", "Lagos State", "210+", "Moderate-High"],
      ["Nnamdi Azikiwe University (UNIZIK)", "Anambra State", "205+", "Moderate"]
    ]
  },
  {
    id: "social-work",
    name: "Social Work",
    degree: "Bachelor of Social Work (B.SW.) / B.Sc.",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "185 - 220 (JAMB)",
    demand: "High",
    universityCount: "25+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, UNN, UNIBEN, UNILORIN +20",
    tags: ["Govt/History", "Economics", "Biology/Lit"],
    summary: "5 O'Level Credits incl. English, Math & Social Sci.",
    overview: "Social Work equips advocates and case managers to support child welfare, healthcare social services, community rehabilitation, and humanitarian relief.",
    learn: ["Case Management & Family Welfare", "Medical & Psychiatric Social Work", "Community Mobilization & Advocacy", "Social Policy & Child Protection Law"],
    jamb: ["Government or History", "Economics or Geography", "Biology, Literature in English, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government or Economics", "Biology or Literature", "One other Social Science/Arts subject"],
    careers: [
      ["Medical / Clinical Social Worker", "Support patient recovery and family care in hospitals."],
      ["Child Protection & NGO Case Officer", "Lead humanitarian safeguarding with UNICEF and NGOs."],
      ["Community Rehabilitation Coordinator", "Manage youth and vulnerable-group support programs."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "215+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "205+", "Moderate"],
      ["University of Nigeria, Nsukka (UNN)", "Enugu State", "200+", "Moderate"]
    ]
  },
  {
    id: "sociology",
    name: "Sociology",
    degree: "Bachelor of Science (B.Sc.)",
    faculty: "Faculty of Social Sciences",
    duration: "4 Years Duration",
    cutoff: "190 - 230 (JAMB)",
    demand: "High",
    universityCount: "55+ accredited Nigerian Universities",
    shortUnis: "UNILAG, UI, OAU, ABU, UNN +50",
    tags: ["Govt/History", "Economics", "Lit/Geography"],
    summary: "5 O'Level Credits incl. English, Math & Social Sci.",
    overview: "Sociology analyzes social institutions, urban change, cultural norms, social inequality, and qualitative/quantitative market and policy research.",
    learn: ["Sociological Theory & Social Stratification", "Quantitative & Qualitative Social Research", "Urban Sociology & Criminology Basics", "Industrial Sociology & Demography"],
    jamb: ["Government or History", "Economics", "Geography, Literature in English, or CRK/IRS"],
    olevel: ["English Language", "Mathematics", "Government or Economics", "Two other Social Science or Arts subjects"],
    careers: [
      ["Social & Market Research Analyst", "Conduct consumer and development research for firms and NGOs."],
      ["HR & Community Relations Officer", "Manage stakeholder engagement for corporations."],
      ["Social Policy & NGO Coordinator", "Design evidence-based social intervention programs."]
    ],
    universities: [
      ["University of Lagos (UNILAG)", "Lagos State", "225+", "Moderate-High"],
      ["University of Ibadan (UI)", "Oyo State", "210+", "Moderate"],
      ["Obafemi Awolowo University (OAU)", "Osun State", "210+", "Moderate"]
    ]
  }
];

extraNigerianCourses.forEach(spec => {
  careerUpCourseDetails.push(buildCareerUpCourse(spec));
});
