// WAEN Curriculum Page - Comprehensive Structured Content Module
// Sourced directly from Curriculum (2).docx and the WAEN Curriculum Implementation Brief

export interface LearningAreaItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  skills: string[];
}

export interface PathwayStage {
  id: string;
  number: string;
  stage: string;
  heading: string;
  content: string;
  focusLabels: string[];
  accent: string;
  icon: string;
}

export interface WacePathwayRow {
  group: string;
  title: string;
  scope: string;
  color: string;
  compulsory: string[];
  additional: {
    rule: string;
    options: string[];
    recommended?: string;
  };
  optional: {
    rule: string;
    options: string[];
  };
}

export interface BookRecord {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  spineColor: string;
  coverPattern: string;
  heading: string;
  description: string;
  details?: string[];
  isPathway?: boolean;
  pathwayKey?: string;
}

export const curriculumHeroData = {
  eyebrow: "WESTERN AUSTRALIAN EDUCATION",
  heading: "Western Australian Curriculum",
  tagline: "Western Australian Standards. Global Opportunities.",
  description:
    "The Western Australian Curriculum is a government-established education framework developed for schools in Western Australia and delivered internationally through authorised programmes.\n\nIt provides a structured learning journey from Kindergarten to senior secondary education, developing knowledge, practical skills, critical thinking and readiness for future opportunities.",
  buttons: [
    { label: "Explore Education Pathways", href: "#education-pathways", primary: true },
    { label: "Discover Learning Areas", href: "#learning-areas", primary: false }
  ],
  scrollLabel: "SCROLL TO EXPLORE THE JOURNEY"
};

export const frameworkData = {
  heading: "A Government-Established Education Framework",
  subheading: "Defined Standards. Trusted Education.",
  description:
    "The Western Australian Curriculum operates within the education framework of the Government of Western Australia.\n\nThe School Curriculum and Standards Authority (SCSA) is an independent statutory authority responsible for curriculum, assessment, achievement standards and senior secondary certification.\n\nThis ensures clearly defined learning expectations and consistent standards of student achievement.",
  statutoryAuthority: {
    name: "School Curriculum and Standards Authority (SCSA)",
    role: "Independent Statutory Authority",
    jurisdiction: "Government of Western Australia",
    badge: "Government of Western Australia"
  },
  pillars: [
    {
      id: "curriculum",
      number: "01",
      title: "Curriculum",
      description: "Coherent, high-quality syllabuses detailing what all students should learn from Kindergarten to Year 12.",
      icon: "BookOpen",
      tag: "Standards Definition"
    },
    {
      id: "assessment",
      number: "02",
      title: "Assessment",
      description: "Standardised evaluation guidelines and tools ensuring fair, reliable measurement of student progress.",
      icon: "CheckCircle2",
      tag: "Rigorous Measurement"
    },
    {
      id: "standards",
      number: "03",
      title: "Achievement Standards",
      description: "Exemplars and grade descriptors describing the quality of learning expected of students at each year level.",
      icon: "Award",
      tag: "Quality Benchmarks"
    },
    {
      id: "certification",
      number: "04",
      title: "Senior Secondary Certification",
      description: "Awarding of the official Western Australian Certificate of Education (WACE) to qualifying Year 12 graduates.",
      icon: "GraduationCap",
      tag: "Official Award"
    }
  ]
};

export const educationPathwaysData: PathwayStage[] = [
  {
    id: "stage-k8",
    number: "01",
    stage: "Kindergarten–Year 8",
    heading: "Building Strong Foundations.",
    content:
      "The early and middle years focus on developing literacy, numeracy, subject knowledge, creativity and critical thinking across a broad curriculum.\n\nStudents progressively develop the skills to investigate, communicate, collaborate and apply their learning in different contexts.",
    focusLabels: ["Foundational Learning", "Broad Knowledge", "Essential Capabilities"],
    accent: "#7952C7",
    icon: "Compass"
  },
  {
    id: "stage-910",
    number: "02",
    stage: "Years 9–10",
    heading: "Exploring Interests. Preparing for the Future.",
    content:
      "Students deepen their understanding across learning areas while developing greater independence, analytical thinking and academic confidence.\n\nFor Pakistani students, successful completion of prescribed requirements may support eligibility for Secondary School Certificate (SSC) equivalence through IBCC.",
    focusLabels: ["Academic Development", "Subject Exploration", "SSC Equivalence Pathway"],
    accent: "#6E308F",
    icon: "Sparkles"
  },
  {
    id: "stage-wace",
    number: "03",
    stage: "Years 11–12: WACE",
    heading: "A Recognised Qualification. Multiple Future Pathways.",
    content:
      "The Western Australian Certificate of Education (WACE) is the senior secondary qualification awarded to students who successfully meet the prescribed requirements.\n\nStudents select courses aligned with their interests and future goals, with pathways towards university, vocational education and employment.\n\nEligible students may also pursue Higher Secondary School Certificate (HSSC) equivalence in Pakistan, subject to IBCC requirements.",
    focusLabels: ["Senior Secondary Qualification", "University Preparation", "HSSC Equivalence Pathway"],
    accent: "#5A2775",
    icon: "ShieldCheck"
  },
  {
    id: "stage-ausmat",
    number: "04",
    stage: "AUSMAT: Year 12",
    heading: "An Accelerated Pathway to Higher Education.",
    content:
      "The Australian Matriculation (AUSMAT) programme offers eligible students a one-year senior secondary pathway based on Western Australian Year 12 courses.\n\nStudents undertake an intensive programme of study that may lead to WACE certification, subject to applicable requirements.\n\nAUSMAT provides an alternative route towards university admission in Australia and internationally.",
    focusLabels: ["One-Year Programme", "WACE Pathway", "University Preparation"],
    accent: "#432A73",
    icon: "Zap"
  }
];

export const eightLearningAreasData: LearningAreaItem[] = [
  {
    id: "english",
    number: "01",
    title: "English",
    tagline: "Communication & Expression",
    description: "Communication, reading, writing and language skills.",
    icon: "BookOpen",
    accent: "#7952C7",
    skills: ["Literary Analysis", "Oral Communication", "Analytical Writing", "Critical Reading"]
  },
  {
    id: "mathematics",
    number: "02",
    title: "Mathematics",
    tagline: "Logic & Problem Solving",
    description: "Numeracy, logical reasoning and problem-solving.",
    icon: "Binary",
    accent: "#5B3A9B",
    skills: ["Mathematical Reasoning", "Data Modelling", "Algebraic Thinking", "Spatial Geometry"]
  },
  {
    id: "science",
    number: "03",
    title: "Science",
    tagline: "Inquiry & Investigation",
    description: "Scientific inquiry, investigation and understanding the natural world.",
    icon: "Atom",
    accent: "#4B2875",
    skills: ["Hypothesis Testing", "Empirical Investigation", "Biological & Physical Sciences", "Scientific Ethics"]
  },
  {
    id: "humanities",
    number: "04",
    title: "Humanities & Social Sciences",
    tagline: "Society & Global Systems",
    description: "History, geography, civics, citizenship and economics.",
    icon: "Globe2",
    accent: "#6E308F",
    skills: ["Historical Inquiry", "Geographic Analysis", "Civic Responsibility", "Economic Awareness"]
  },
  {
    id: "technologies",
    number: "05",
    title: "Technologies",
    tagline: "Design & Digital Innovation",
    description: "Digital literacy, design thinking and technological solutions.",
    icon: "Cpu",
    accent: "#7B439B",
    skills: ["Computational Thinking", "Design Systems", "Prototyping Solutions", "Digital Systems"]
  },
  {
    id: "arts",
    number: "06",
    title: "The Arts",
    tagline: "Creativity & Aesthetic Form",
    description: "Creativity, expression and artistic understanding.",
    icon: "Palette",
    accent: "#8A57A6",
    skills: ["Creative Expression", "Visual Arts", "Performing Arts", "Aesthetic Interpretation"]
  },
  {
    id: "health-pe",
    number: "07",
    title: "Health & Physical Education",
    tagline: "Wellbeing & Human Development",
    description: "Physical wellbeing, healthy living and personal development.",
    icon: "HeartPulse",
    accent: "#9B68B8",
    skills: ["Movement Competence", "Personal Wellbeing", "Team Dynamics", "Lifelong Health"]
  },
  {
    id: "languages",
    number: "08",
    title: "Languages",
    tagline: "Multilingualism & Culture",
    description: "Language proficiency and intercultural understanding.",
    icon: "Languages",
    accent: "#A77CC4",
    skills: ["Linguistic Fluency", "Cultural Perspectives", "Cross-Border Dialogue", "Translational Skills"]
  }
];

export const pakistaniAdditionalSubjects = {
  title: "Additional Subjects for Pakistani Students",
  text: "Islamic Studies and Pakistan Studies may be incorporated to address applicable national education requirements, alongside relevant language requirements.",
  subjects: [
    {
      name: "Islamic Studies",
      scope: "Core moral, spiritual and historical principles addressing national curriculum standards."
    },
    {
      name: "Pakistan Studies",
      scope: "History, constitutional development, geography and social fabric of Pakistan."
    }
  ],
  note: "Preserved separately from the eight core Western Australian learning areas to respect jurisdictional curriculum structure."
};

export const integratedLearningData = {
  heading: "Connecting Subjects. Deepening Understanding.",
  intro:
    "Learning does not always happen within the boundaries of a single subject.\n\nThe Western Australian Curriculum provides opportunities for teachers to connect knowledge and skills across learning areas through inquiry, projects and real-world challenges.",
  scopeNote: "This approach runs from Kindergarten to Year 6 (K–6), fostering integrated foundational comprehension.",
  caseStudy: {
    theme: "Environmental Sustainability",
    tagline: "Real-World Multi-Disciplinary Inquiry Project",
    disciplines: [
      {
        subject: "Science",
        role: "Investigating environmental issues.",
        color: "#10B981",
        icon: "Leaf",
        detail: "Ecosystem observation, carbon cycle analysis, and testing water or soil samples."
      },
      {
        subject: "Mathematics",
        role: "Analysing data and measuring impact.",
        color: "#3B82F6",
        icon: "BarChart3",
        detail: "Statistical data collection, graphing environmental metrics, and projecting waste reductions."
      },
      {
        subject: "Humanities",
        role: "Understanding communities and environmental responsibility.",
        color: "#F59E0B",
        icon: "Landmark",
        detail: "Studying policy impact, community urban planning, and civic sustainability responsibilities."
      },
      {
        subject: "Technologies",
        role: "Designing practical solutions.",
        color: "#8B5CF6",
        icon: "Layers",
        detail: "Prototyping renewable energy models, recycling mechanisms, and sensor monitoring."
      },
      {
        subject: "English",
        role: "Researching, presenting and communicating findings.",
        color: "#EC4899",
        icon: "MessageSquare",
        detail: "Writing investigative reports, preparing persuasive presentations, and stakeholder advocacy."
      }
    ]
  },
  closingText:
    "This approach helps students understand how different disciplines work together while maintaining the learning expectations of each subject."
};

export const generalCapabilitiesData = {
  heading: "Developing Skills for Learning and Life.",
  intro: "Alongside subject knowledge, students develop seven general capabilities.",
  capabilities: [
    {
      id: "literacy",
      name: "Literacy",
      desc: "Comprehending and composing written, oral, and visual texts with clarity and confidence.",
      icon: "FileText",
      color: "#7952C7"
    },
    {
      id: "numeracy",
      name: "Numeracy",
      desc: "Using mathematical ideas, calculations, and spatial reasoning across everyday life and learning.",
      icon: "Calculator",
      color: "#6E308F"
    },
    {
      id: "ict",
      name: "Information and Communication Technology (ICT) Capability",
      desc: "Accessing, generating, and evaluating information using digital technologies safely and effectively.",
      icon: "Monitor",
      color: "#5A2775"
    },
    {
      id: "critical-creative",
      name: "Critical and Creative Thinking",
      desc: "Generating novel ideas, evaluating hypotheses, solving complex problems, and reflecting critically.",
      icon: "Lightbulb",
      color: "#432A73"
    },
    {
      id: "personal-social",
      name: "Personal and Social Capability",
      desc: "Understanding self, managing emotions, establishing positive relationships, and working collaboratively.",
      icon: "Users",
      color: "#7B439B"
    },
    {
      id: "ethical",
      name: "Ethical Understanding",
      desc: "Recognising ethical values, analyzing complex moral dilemmas, and considering consequences of actions.",
      icon: "Scale",
      color: "#8A57A6"
    },
    {
      id: "intercultural",
      name: "Intercultural Understanding",
      desc: "Appreciating cultural diversity, cultivating mutual respect, and connecting across cultural contexts.",
      icon: "Globe",
      color: "#9B68B8"
    }
  ],
  closing:
    "These capabilities support students in analysing information, communicating effectively, working collaboratively and responding to unfamiliar challenges."
};

export const breadthSpecialisationData = {
  heading: "Explore Widely. Choose Confidently.",
  paragraphs: [
    "Broad learning across the compulsory years gives students opportunities to discover their strengths, interests and abilities.",
    "As students progress towards Years 11 and 12, they can select senior secondary courses aligned with their academic interests and future education pathways.",
    "This progression combines a broad educational foundation with opportunities for greater specialisation."
  ],
  bannerStatement: "DIFFERENT SUBJECTS. CONNECTED LEARNING. GREATER POSSIBILITIES.",
  subtext: "An education that encourages students not only to acquire knowledge, but to connect, apply and build upon it.",
  buttons: [
    { label: "Explore Education Pathways", href: "#education-pathways" },
    { label: "Discover Teaching & Assessment", href: "#assessment-section" }
  ]
};

export const waceAusmatIntroData = {
  mainHeading: "WACE & AUSMAT",
  tagline: "Recognised Qualifications. Specialised Pathways. Global Opportunities.",
  intro:
    "Western Australian senior secondary education offers students structured pathways towards university, vocational education and future careers.\n\nThrough the Western Australian Certificate of Education (WACE) and the Australian Matriculation (AUSMAT) programme, eligible students can pursue senior secondary qualifications aligned with their academic interests and future ambitions."
};

export const academicBooksData: BookRecord[] = [
  {
    id: "book-wace-overview",
    title: "WACE Overview",
    subtitle: "Two-Year Senior Qualification",
    color: "#432A73",
    spineColor: "#321E56",
    coverPattern: "gold-foil",
    heading: "Two Years. A Recognised Senior Secondary Qualification.",
    description:
      "WACE is the official senior secondary qualification awarded by the School Curriculum and Standards Authority (SCSA), Government of Western Australia.\n\nDelivered across Years 11 and 12, the programme combines specialised courses, school-based assessments and applicable external examinations.\n\nStudents who satisfy the prescribed requirements receive the WACE, supporting progression towards higher education, vocational training and employment.",
    details: [
      "Official senior secondary qualification from SCSA, Western Australia",
      "Two-year cohort model across Years 11 and 12",
      "Combines school assessments with state external examinations",
      "Gateway to ATAR rank and higher education admission globally"
    ],
    isPathway: false
  },
  {
    id: "book-pre-medical",
    title: "Pre-Medical",
    subtitle: "Medicine, Health & Bio Sciences",
    color: "#2D5A43",
    spineColor: "#1E3E2E",
    coverPattern: "medical-crest",
    heading: "Pre-Medical Pathway",
    description: "A subject pathway relevant to students interested in medicine, healthcare and biological sciences.",
    details: [
      "Compulsory: EAL/D, Chemistry, Physics, Biology",
      "Additional (Choose 1): Mathematics Methods (Recommended) OR Mathematics Applications, Human Biology, Psychology",
      "Optional (Choose 1): Mathematics Methods/Applications, Human Biology, Psychology, Economics, Computer Science, Career & Enterprise"
    ],
    isPathway: true,
    pathwayKey: "pre-med"
  },
  {
    id: "book-pre-eng",
    title: "Pre-Engineering",
    subtitle: "Math, Engineering & Applied Sciences",
    color: "#1E3A5F",
    spineColor: "#142842",
    coverPattern: "engineering-grid",
    heading: "Pre-Engineering Pathway",
    description: "A subject pathway relevant to engineering, mathematics and applied sciences.",
    details: [
      "Compulsory: EAL/D, Mathematics Methods, Physics, Chemistry",
      "Additional (Choose 1): Mathematics Specialist (Recommended) OR Mathematics Applications",
      "Optional (Choose 1): Computer Science, Economics, Business Management & Enterprise, Biology, Psychology, Career & Enterprise"
    ],
    isPathway: true,
    pathwayKey: "pre-eng"
  },
  {
    id: "book-comp-sci",
    title: "Computer Science",
    subtitle: "Software, Computing & Tech Systems",
    color: "#1F2937",
    spineColor: "#111827",
    coverPattern: "code-matrix",
    heading: "Computer Science Pathway",
    description: "A subject pathway relevant to computing, software and technology-related disciplines.",
    details: [
      "Compulsory: EAL/D, Computer Science, Mathematics Methods, Physics",
      "Additional (Choose 1): Mathematics Specialist (Recommended) OR Mathematics Applications",
      "Optional (Choose 1): Accounting & Finance, Economics, Business Management & Enterprise, Psychology, Career & Enterprise"
    ],
    isPathway: true,
    pathwayKey: "comp-sci"
  },
  {
    id: "book-business",
    title: "Business",
    subtitle: "Commerce, Finance & Enterprise",
    color: "#6B21A8",
    spineColor: "#4C1D95",
    coverPattern: "business-lines",
    heading: "Business Pathway",
    description: "A subject pathway relevant to commerce, accounting, finance and management.",
    details: [
      "Compulsory: EAL/D, Business Management & Enterprise, Economics, Accounting & Finance",
      "Additional (Choose 1): Mathematics Applications (Recommended) OR Mathematics Methods, Psychology, Computer Science",
      "Optional (Choose 1): Mathematics Methods/Applications, Computer Science, Psychology, Career & Enterprise"
    ],
    isPathway: true,
    pathwayKey: "business"
  },
  {
    id: "book-ausmat",
    title: "AUSMAT",
    subtitle: "Accelerated 1-Year Route",
    color: "#78350F",
    spineColor: "#451A03",
    coverPattern: "ausmat-wings",
    heading: "An Accelerated Route Towards Higher Education.",
    description:
      "The Australian Matriculation (AUSMAT) programme provides an alternative one-year senior secondary pathway for eligible students.\n\nStudents undertake Western Australian Year 12 courses and assessments, with the opportunity to achieve WACE certification by satisfying the applicable requirements.\n\nAUSMAT offers a focused route towards university admission in Australia and internationally.",
    details: [
      "One-year concentrated delivery based on Year 12 courses",
      "Same SCSA curriculum standards and external examinations",
      "Leads to the same official WACE certification upon satisfying requirements",
      "Recognised for direct university entrance worldwide"
    ],
    isPathway: false
  }
];

export const wacePathwaysTableData: WacePathwayRow[] = [
  {
    group: "Pre-Medical",
    title: "Pre-Medical Group",
    scope: "Medicine, healthcare and biological sciences",
    color: "#10B981",
    compulsory: [
      "English as an Additional Language/Dialect (EAL/D)",
      "Chemistry",
      "Physics",
      "Biology"
    ],
    additional: {
      rule: "Choose at least 1 subject from the following:",
      recommended: "Mathematics Methods (Recommended)",
      options: [
        "Mathematics Methods (Recommended) OR Mathematics Applications",
        "Human Biology",
        "Psychology"
      ]
    },
    optional: {
      rule: "Choose 1 optional subject to complete 6-course selection (if applicable):",
      options: [
        "Mathematics Methods or Mathematics Applications",
        "Human Biology",
        "Psychology",
        "Economics",
        "Computer Science",
        "Career and Enterprise / Careers & Employability"
      ]
    }
  },
  {
    group: "Pre-Engineering",
    title: "Pre-Engineering Group",
    scope: "Engineering, mathematics and applied sciences",
    color: "#3B82F6",
    compulsory: [
      "English as an Additional Language/Dialect (EAL/D)",
      "Mathematics Methods",
      "Physics",
      "Chemistry"
    ],
    additional: {
      rule: "Choose at least 1 subject from the following:",
      recommended: "Mathematics Specialist (Recommended)",
      options: [
        "Mathematics Specialist (Recommended) OR Mathematics Applications"
      ]
    },
    optional: {
      rule: "Choose 1 optional subject to complete 6-course selection (if applicable):",
      options: [
        "Computer Science",
        "Economics",
        "Business Management and Enterprise",
        "Biology",
        "Psychology",
        "Career and Enterprise / Careers & Employability"
      ]
    }
  },
  {
    group: "Computer Science",
    title: "Computer Science Group",
    scope: "Computing, software and technology-related disciplines",
    color: "#8B5CF6",
    compulsory: [
      "English as an Additional Language/Dialect (EAL/D)",
      "Computer Science",
      "Mathematics Methods",
      "Physics"
    ],
    additional: {
      rule: "Choose at least 1 subject from the following:",
      recommended: "Mathematics Specialist (Recommended)",
      options: [
        "Mathematics Specialist (Recommended) OR Mathematics Applications"
      ]
    },
    optional: {
      rule: "Choose 1 optional subject to complete 6-course selection (if applicable):",
      options: [
        "Accounting and Finance",
        "Economics",
        "Business Management and Enterprise",
        "Psychology",
        "Career and Enterprise / Careers & Employability"
      ]
    }
  },
  {
    group: "Business",
    title: "Business Group",
    scope: "Commerce, accounting, finance and management",
    color: "#EC4899",
    compulsory: [
      "English as an Additional Language/Dialect (EAL/D)",
      "Business Management and Enterprise",
      "Economics",
      "Accounting and Finance"
    ],
    additional: {
      rule: "Choose at least 1 subject from the following:",
      recommended: "Mathematics Applications (Recommended)",
      options: [
        "Mathematics Applications (Recommended) OR Mathematics Methods",
        "Psychology",
        "Computer Science"
      ]
    },
    optional: {
      rule: "Choose 1 optional subject to complete 6-course selection (if applicable):",
      options: [
        "Mathematics Methods or Mathematics Applications",
        "Computer Science",
        "Psychology",
        "Career and Enterprise / Careers & Employability"
      ]
    }
  }
];

export const assessmentAtarData = {
  heading: "Continuous Assessment. Recognised Achievement. University Pathways.",
  splitSection: {
    title: "Assessment Structure for Year 12 ATAR Courses",
    intro: "For Year 12 ATAR courses, assessment consists of two components:",
    internal: {
      percentage: "50%",
      title: "School-Based Assessment",
      description: "Evaluates student performance through assessments conducted during the academic year."
    },
    external: {
      percentage: "50%",
      title: "External Examination",
      description: "A final examination administered by SCSA to assess achievement against common standards."
    },
    supportNote: "This combination recognises students' performance throughout the year alongside their achievement in external examinations."
  },
  atarSection: {
    heading: "What Is ATAR?",
    paragraphs: [
      "The Australian Tertiary Admission Rank (ATAR) is a ranking used by Australian universities to assess applicants for admission.",
      "ATAR is not an examination or a qualification. It is a percentile ranking derived from eligible senior secondary course results.",
      "For example, an ATAR of 90.00 indicates that a student has performed at or above approximately 90% of the relevant age cohort.",
      "Universities use ATAR alongside applicable course prerequisites and admission requirements."
    ]
  },
  certificationSection: {
    heading: "WACE Certification",
    paragraphs: [
      "The Western Australian Certificate of Education (WACE) is the senior secondary qualification awarded by SCSA to students who meet its prescribed requirements.",
      "Students may achieve WACE through eligible combinations of ATAR, General and vocational education pathways."
    ],
    distinctionStatement: "WACE IS THE QUALIFICATION. ATAR IS THE UNIVERSITY ADMISSION RANKING."
  }
};

export const waceVsAusmatData = {
  heading: "WACE vs AUSMAT",
  intro: "A clear comparison between the standard two-year senior secondary programme and the accelerated one-year route.",
  columns: [
    {
      feature: "Duration",
      wace: "Two years",
      ausmat: "One year"
    },
    {
      feature: "School Years",
      wace: "Years 11–12",
      ausmat: "Year 12"
    },
    {
      feature: "Certification",
      wace: "WACE upon meeting requirements",
      ausmat: "WACE upon meeting requirements"
    },
    {
      feature: "External Examinations",
      wace: "Applicable Year 12 ATAR examinations",
      ausmat: "Same final-year ATAR examinations"
    },
    {
      feature: "University Pathways",
      wace: "Australia and international universities",
      ausmat: "Australia and international universities"
    }
  ],
  clarificationNote: "Both pathways lead to the same official Western Australian Certificate of Education (WACE) awarded by SCSA upon satisfying prescribed requirements."
};

export const ibccEquivalenceData = {
  mainHeading: "Global Education. Local Recognition.",
  intro:
    "The Western Australian education pathway connects international learning with Pakistan's national qualification framework through the Inter Boards Coordination Commission (IBCC).\n\nIBCC assesses eligible qualifications for equivalence with Pakistan's Secondary School Certificate (SSC) and Higher Secondary School Certificate (HSSC), subject to prescribed academic and documentation requirements.",
  sscSection: {
    stage: "Year 10 — SSC Equivalence",
    heading: "International Curriculum. Secondary School Recognition.",
    text: "Students completing the Western Australian Year 10 programme may qualify for SSC (Science Group) equivalence, provided they satisfy IBCC's prescribed subject requirements.",
    pakistanCohort: {
      label: "Students Studying in Pakistan",
      count: "8 Subjects Required",
      subjects: [
        "English",
        "Mathematics",
        "Urdu",
        "Islamic Studies",
        "Pakistan Studies",
        "3 Approved Elective Subjects"
      ]
    },
    overseasCohort: {
      label: "Students Studying Overseas",
      count: "5 Subjects Required",
      subjects: [
        "English",
        "Mathematics",
        "3 Approved Elective Subjects"
      ]
    },
    assessmentNote: "Year 10 achievement is assessed and reported by the school against SCSA's curriculum and achievement standards, without an external SCSA Year 10 public examination."
  },
  hsscSection: {
    stage: "WACE — HSSC Equivalence",
    heading: "Recognised Senior Secondary Pathways.",
    text: "The Western Australian Certificate of Education (WACE), awarded by SCSA upon successful completion of its requirements, provides a pathway towards HSSC equivalence in Pakistan.\n\nIBCC specifies a minimum of five and a maximum of six subjects, including compulsory and additional subjects aligned with the student's chosen academic group.",
    pathways: [
      {
        name: "Pre-Medical",
        scope: "Medicine, healthcare and biological sciences."
      },
      {
        name: "Pre-Engineering",
        scope: "Engineering, mathematics and applied sciences."
      },
      {
        name: "Computer Science",
        scope: "Computing, software and technology-related disciplines."
      },
      {
        name: "Business",
        scope: "Commerce, accounting, finance and management."
      }
    ],
    guidanceNote: "Each pathway has prescribed subject combinations that students should consider before selecting their senior secondary courses."
  },
  atarNotice: {
    heading: "ATAR and IBCC",
    text: "The Australian Tertiary Admission Rank (ATAR) is not required for IBCC equivalence. ATAR is a university admission ranking, whereas equivalence is based on academic qualifications and applicable requirements."
  },
  closingSection: {
    tagline: "International Opportunities. Local Continuity.",
    text: "IBCC equivalence enables eligible students to seek recognition of their Western Australian qualifications within Pakistan's education framework.\n\nCombined with WACE's international higher education pathways, this allows families to plan for educational opportunities in Pakistan and abroad.",
    banner: "STUDY GLOBALLY. PROGRESS LOCALLY."
  }
};

export const globalOpportunitiesData = {
  heading: "Global Reach. Greater Opportunities.",
  tagline: "An International Education with Pathways Beyond School.",
  text: "Western Australian education programmes have an established international presence, connecting students across multiple countries through a common framework of curriculum and achievement standards.\n\nThe Western Australian Certificate of Education (WACE) supports applications to universities in Australia and internationally, subject to admission requirements.",
  scholarship: {
    title: "University Scholarship Opportunities",
    text: "Eligible WACE graduates may also access university scholarship opportunities, including awards of up to AUD 50,000 at participating institutions, subject to scholarship-specific criteria and availability.",
    disclaimer: "Clearly distinguishes eligibility from guaranteed admission or funding."
  },
  destinations: [
    { country: "Australia", desc: "Direct pathway to Go8 and top tier Australian universities via ATAR." },
    { country: "United Kingdom", desc: "Recognised across Russell Group and UK universities with UCAS tariff equivalence." },
    { country: "United States & Canada", desc: "Valued for holistic assessment, rigorous STEM, and language competence." },
    { country: "Pakistan & South Asia", desc: "Seamless local continuity through official IBCC equivalence for SSC & HSSC." },
    { country: "Singapore & Asia-Pacific", desc: "World-class regional university destinations recognising Western Australian credentials." }
  ]
};

export const curriculumCtaData = {
  mainStatement: "Different Subjects. Connected Learning. Greater Possibilities.",
  supportingHeading: "Discover Your Future with Western Australian Education.",
  text: "Explore Western Australian education with a clear understanding of curriculum standards, recognised qualifications and future study pathways.",
  buttons: [
    { label: "Explore WACE Pathways", href: "#interactive-bookshelf", primary: true },
    { label: "Discover Education Pathways", href: "#education-pathways", primary: false },
    { label: "Visit IBCC Equivalence Guidelines", href: "#ibcc-equivalence", primary: false }
  ]
};
