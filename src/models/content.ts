export type ContentStatus = "approved" | "source-derived" | "verify";
export type PageTheme = "dawn" | "day" | "dusk" | "night" | "mint";

export interface ContentSection {
  title: string;
  kicker?: string;
  body: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
  note?: string;
}

export interface PageRecord {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  intro: string;
  description: string;
  sourceUrl: string;
  status: ContentStatus;
  theme: PageTheme;
  sections: ContentSection[];
  related?: string[];
}

export interface NavGroup {
  label: string;
  href?: string;
  items?: { label: string; href: string }[];
}

export interface CurriculumStage {
  id: string;
  years: string;
  label: string;
  title: string;
  summary: string;
  href: string;
  colour: string;
  object: "blocks" | "pencil" | "diagram" | "diploma" | "orbit";
  image: string;
}

export interface ServiceRecord {
  id: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
  image: string;
  metaphor: "organise" | "language" | "connect" | "weave";
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const nav: NavGroup[] = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT",
    href: "/what-is-waen/",
    items: [
      { label: "About WAEN", href: "/what-is-waen/" },
      { label: "SCSA International", href: "/what-is-scsa/" },
      { label: "Leadership", href: "/our-team/" },
    ],
  },
  {
    label: "WA CURRICULUM",
    href: "/curriculum/",
    items: [
      { label: "Curriculum Overview", href: "/curriculum/" },
      { label: "Kindergarten–Year 10", href: "/kindergarten/" },
      { label: "8 Learning Areas", href: "/curriculum/learning-areas/" },
      { label: "Teaching & Assessment", href: "/teaching-assessment/" },
    ],
  },
  {
    label: "IBCC",
    href: "/pathways/",
  },
  {
    label: "WACE",
    href: "/wace/",
    items: [
      { label: "What is WACE?", href: "/wace/" },
      { label: "Years 11–12", href: "/wace/" },
      { label: "University Pathways", href: "/future-study/" },
      { label: "Recognition", href: "/certification-and-recognition-in-pakistan/" },
    ],
  },
  {
    label: "OPPORTUNITIES",
    href: "/opportunities/",
    items: [
      { label: "Opportunities Overview", href: "/opportunities/" },
      { label: "For Parents", href: "/opportunities/parents/" },
      { label: "For Students", href: "/opportunities/students/" },
      { label: "Frequently Asked Questions", href: "/opportunities/faqs/" },
      { label: "IBCC Equivalence Details", href: "/certification-and-recognition-in-pakistan/" },
    ],
  },
  {
    label: "FOR SCHOOLS",
    href: "/for-schools/",
    items: [
      { label: "Become a WA Curriculum School", href: "/for-schools/" },
      { label: "Implementation Support", href: "/curriculum-support/" },
      { label: "Teacher Readiness", href: "/support/" },
      { label: "Expression of Interest", href: "/eoi-form/" },
    ],
  },
  { label: "CONTACT", href: "/contact-us/" },
];

export const contact = {
  email: "info@waen.com.au",
  /* email cards at the foot of the contact page */
  mailCards: [
    { label: "Email", address: "info@waen.com.au" },
    { label: "SCSA email", address: "info@scsa.wa.edu.au" },
  ],
  /* office-hour blocks on the contact page; start/span (hours) draw the clock arc */
  hours: [
    { title: "SCSA office hours", days: "Monday–Friday", open: "8:00 AM", close: "4:30 PM", start: 8, span: 8.5 },
    { title: "WAEN office hours", days: "Monday–Saturday", open: "10:00 AM", close: "7:00 PM", start: 10, span: 9 },
  ],
  offices: [
    {
      city: "Gujranwala",
      label: "Head Office",
      phone: "+92 300 0450 060",
      tel: "+923000450060",
      address:
        "Opposite Punjab Group of Colleges, Sialkot Bypass Road, Near Garden Town, Gujranwala",
    },
    {
      city: "Lahore",
      label: "Office",
      phone: "+92 333 8240 128",
      tel: "+923338240128",
      address: "67, F1 Johar Town, Lahore",
    },
    {
      city: "Islamabad",
      label: "Information",
      phone: "+92 309 5500 000",
      tel: "+923095500000",
      address: "Call the WAEN information line for the current meeting location.",
    },
  ],
};

/** Meeting booking on the contact page: requests are emailed to this address. */
export const meeting = {
  email: "hira.zulfiqar@waen.com.au",
  timeZone: "Asia/Karachi",
  zoneLabel: "Pakistan time, PKT",
  slotMinutes: 30,
  /** bookable hours follow WAEN office hours (Mon–Sat 10 AM–7 PM): [open, close] in 24h clock per weekday, Sunday = 0; null = closed */
  hours: [null, [10, 19], [10, 19], [10, 19], [10, 19], [10, 19], [10, 19]] as ([number, number] | null)[],
  /** how far ahead a meeting can be booked, and the shortest notice */
  daysAhead: 60,
  minNoticeMinutes: 60,
};

export const learningAreas = [
  "English",
  "Mathematics",
  "Science",
  "Humanities and Social Sciences",
  "Health and Physical Education",
  "The Arts",
  "Technologies",
  "Languages",
];

export const curriculumStages: CurriculumStage[] = [
  {
    id: "early",
    years: "K–2",
    label: "Curiosity",
    title: "Early years become a language for learning.",
    summary:
      "Play, observation and purposeful experiences build the first habits of communication, inquiry and belonging.",
    href: "/kindergarten/",
    colour: "#c4a6dc",
    object: "blocks",
    image: "/assets/au-kids-kindergarten.webp",
  },
  {
    id: "foundation",
    years: "K–10",
    label: "Foundation",
    title: "Knowledge connects across eight learning areas.",
    summary:
      "A coherent year-by-year curriculum develops knowledge, skills, values and attitudes while tracking progress.",
    href: "/k-10/",
    colour: "#9b72c0",
    object: "pencil",
    image: "/assets/au-kids-classroom.webp",
  },
  {
    id: "senior",
    years: "11–12",
    label: "Direction",
    title: "WACE opens a rigorous senior pathway.",
    summary:
      "A two-year senior secondary program brings school assessment, external examinations and recognised reporting together.",
    href: "/wace/",
    colour: "#7b4fa8",
    object: "diagram",
    image: "/assets/slide-wace-students.webp",
  },
  {
    id: "wam",
    years: "Year 12",
    label: "Acceleration",
    title: "WAM offers a focused one-year route.",
    summary:
      "A Year 12 pre-university program with structured courses, assessment, moderation and pathway planning.",
    href: "/wam/",
    colour: "#653e8a",
    object: "diploma",
    image: "/assets/career-workshop.webp",
  },
  {
    id: "future",
    years: "Beyond",
    label: "Possibility",
    title: "Learning travels into future study.",
    summary:
      "Students can explore current university, pathway and English-college options in Western Australia and beyond.",
    href: "/future-study/",
    colour: "#4a2868",
    object: "orbit",
    image: "/assets/career-campus.webp",
  },
];

export const services: ServiceRecord[] = [
  {
    id: "curriculum",
    title: "Curriculum Support",
    summary: "From framework to a confident classroom.",
    detail:
      "Implementation guidance, professional learning, lesson planning, assessment tools and practical resources for educators.",
    href: "/curriculum-support/",
    image: "/assets/service-curriculum.webp",
    metaphor: "organise",
  },
  {
    id: "language",
    title: "Language Learning",
    summary: "Language becomes connection.",
    detail:
      "English learning that combines grammar and vocabulary with practical communication, digital tools and personalised feedback.",
    href: "/language-learning/",
    image: "/assets/service-language.webp",
    metaphor: "language",
  },
  {
    id: "partnerships",
    title: "Educational Partnerships",
    summary: "Separate institutions build something shared.",
    detail:
      "Schools, universities and education institutions connect around knowledge, resources, educator growth and joint initiatives.",
    href: "/educational-partnerships/",
    image: "/assets/service-partnerships.webp",
    metaphor: "connect",
  },
  {
    id: "exchange",
    title: "Cultural Exchange",
    summary: "Different paths weave into understanding.",
    detail:
      "Events, workshops, language exchange, guest speakers and institutional collaboration build global awareness.",
    href: "/cultural-exchange/",
    image: "/assets/service-culture.webp",
    metaphor: "weave",
  },
];

export const team: TeamMember[] = [
  {
    name: "Zahoor Elahi",
    role: "Chief Executive Officer",
    image: "/assets/zahoor-elahi.png",
    bio: "Zahoor’s published leadership message centres on high-quality international education, academic achievement, creativity, leadership and student responsibility through Western Australian curriculum pathways.",
  },
  {
    name: "Saleem Shaheen",
    role: "Managing Director",
    image: "/assets/saleem-shaheen.jpg",
    bio: "Saleem leads WAEN’s institutional development, educator support and relationship-building work, with a focus on bringing Western Australian Curriculum standards to schools in Pakistan.",
  },
  {
    name: "Gulsana Mansha",
    role: "Head of Academics",
    image: "/assets/gulsana-mansha.jpg",
    bio: "Gulsana leads academic quality and supports innovative learning practice across WAEN’s curriculum work.",
  },
];

export const pages: PageRecord[] = [
  {
    slug: "what-is-waen",
    title: "What is WAEN?",
    shortTitle: "What is WAEN",
    eyebrow: "A connected education network",
    intro:
      "The Western Australian Education Network supports schools, educators and learners engaging with Western Australian curriculum pathways from Kindergarten to Year 12.",
    description:
      "Learn how WAEN connects curriculum implementation, educator support, cultural exchange and pathways into future study.",
    sourceUrl: "https://waen.com.au/what-is-waen/",
    status: "source-derived",
    theme: "day",
    sections: [
      {
        kicker: "The network",
        title: "Local understanding. International perspective.",
        body: [
          "WAEN’s purpose is to connect schools and educators with the structure, support and learning culture of Western Australian Curriculum. Its published pathway spans the early years, K–10, senior secondary options and preparation for further study.",
          "The network brings curriculum guidance, professional learning, educational partnerships and cultural exchange into one connected experience rather than treating them as separate services.",
        ],
      },
      {
        kicker: "What WAEN offers",
        title: "A framework schools can put into practice.",
        body: [
          "WAEN introduces and supports curriculum implementation, helps educators strengthen planning and assessment, and creates opportunities for cross-cultural learning.",
        ],
        bullets: [
          "Curriculum introduction and implementation support",
          "Professional development for educators",
          "Assessment and examination guidance",
          "Language learning and cultural exchange",
          "Educational partnerships and future-study connections",
        ],
        image: "/assets/hero-classroom.webp",
        imageAlt: "Students collaborating around a classroom table",
      },
      {
        kicker: "Mission",
        title: "Confident learners, grounded in integrity.",
        body: [
          "WAEN’s published mission brings education, language and cultural exchange together to help learners become confident, creative and responsible.",
          "Integrity, humility and excellence shape that work, alongside an ambition to make rigorous learning culturally relevant for schools and students in Pakistan.",
        ],
      },
    ],
    related: ["/kindergarten/", "/k-10/", "/support/"],
  },
  {
    slug: "what-is-scsa",
    title: "What is SCSA?",
    shortTitle: "What is SCSA",
    eyebrow: "Curriculum, assessment and standards",
    intro:
      "The School Curriculum and Standards Authority is the Western Australian government authority responsible for curriculum, assessment and standards from Kindergarten to Year 12.",
    description:
      "An overview of SCSA, the Western Australian curriculum, assessment practice and international school support.",
    sourceUrl: "https://waen.com.au/what-is-scsa/",
    status: "source-derived",
    theme: "mint",
    sections: [
      {
        kicker: "The authority",
        title: "A public framework for quality and progression.",
        body: [
          "SCSA develops and maintains curriculum and assessment requirements, supports consistent standards and provides resources that help schools plan learning and evaluate progress.",
          "Its work includes curriculum design, quality review, senior secondary certification and arrangements for approved international delivery.",
        ],
        image: "/assets/scsa-section.jpg",
        imageAlt: "Students learning together in a classroom",
      },
      {
        kicker: "Learning for life",
        title: "Knowledge and transferable capability.",
        body: [
          "The curriculum is designed to develop disciplinary knowledge alongside critical and creative thinking, personal and social capability, and intercultural understanding.",
          "Assessment materials and annotated work samples help teachers make judgements about student achievement and plan the next stage of learning.",
        ],
      },
      {
        kicker: "Four principles",
        title: "Opportunity, rigour, partnership and preparation.",
        body: [
          "The WAEN source material presents four ideas beneath SCSA’s international education approach.",
        ],
        bullets: [
          "Access to high-quality educational opportunity",
          "Fairness and rigour in standards and assessment",
          "Partnership with schools and educators",
          "Preparation for study, work and life beyond school",
        ],
        image: "/assets/international-timeline.jpg",
        imageAlt: "Timeline of Western Australian international education",
        note: "Schools should confirm current licensing, approval and certification arrangements directly with SCSA International.",
      },
    ],
    related: ["/support/", "/wace/", "/wam/"],
  },
  {
    slug: "kindergarten",
    title: "WA Early Years International",
    shortTitle: "Kindergarten–Year 2",
    eyebrow: "Kindergarten–Year 2",
    intro:
      "A purposeful early-years pathway where play, communication, observation and guided inquiry become foundations for lifelong learning.",
    description:
      "Kindergarten to Year 2 curriculum structure, planning, assessment and moderation information.",
    sourceUrl: "https://waen.com.au/kindergarten/",
    status: "source-derived",
    theme: "dawn",
    sections: [
      {
        kicker: "Purpose",
        title: "Learning begins through relationships and experience.",
        body: [
          "The early-years program supports teachers to plan learning, monitor progress and report clearly to families. The Early Years Learning Framework influences Kindergarten and Pre-primary practice, while the Western Australian curriculum provides increasing structure through Year 2.",
          "SCSA does not set an entry requirement for this stage. Teaching and reporting use Standard Australian English while recognising the language backgrounds children bring to school.",
        ],
        image: "/assets/hero-student.webp",
        imageAlt: "A diverse group of young students learning together",
      },
      {
        kicker: "Structure",
        title: "From integrated play to eight connected learning areas.",
        body: [
          "Kindergarten and Pre-primary use developmentally appropriate experiences and intentional teaching. Across Pre-primary to Year 2, learning is organised through the eight curriculum learning areas.",
        ],
        bullets: learningAreas,
        image: "/assets/curriculum-k2.png",
        imageAlt: "Kindergarten to Year 2 curriculum overview graphic",
      },
      {
        kicker: "Delivery and resources",
        title: "Time serves the learning, not the timetable.",
        body: [
          "Schools use current syllabus and support materials to plan appropriate time, resources and sequences. Textbooks may support teaching, but they do not replace professional planning or the curriculum itself.",
        ],
        note: "Use current SCSA International guidance for official notional hours and resource requirements.",
      },
      {
        kicker: "Assessment",
        title: "Observe, interpret, respond.",
        body: [
          "Assessment is ongoing and draws on observations, conversations, student work and planned tasks. Moderation helps teachers compare evidence and make consistent judgements about progress.",
        ],
      },
    ],
    related: ["/k-10/", "/curriculum-support/", "/support/"],
  },
  {
    slug: "k-10",
    title: "WA K–10 International",
    shortTitle: "K–10",
    eyebrow: "A coherent learning progression",
    intro:
      "A year-by-year curriculum that develops knowledge, skills, values and attitudes while preparing students for senior secondary study.",
    description:
      "Western Australian K–10 International curriculum, learning areas, assessment and progression.",
    sourceUrl: "https://waen.com.au/k-10/",
    status: "source-derived",
    theme: "day",
    sections: [
      {
        kicker: "The program",
        title: "Plan, teach, assess, report—and keep moving.",
        body: [
          "Schools design learning programs from the relevant year-level syllabuses, monitor achievement and report progress to parents and carers. Each year builds toward the next, creating continuity into WACE International or another senior pathway.",
          "The program is delivered in Standard Australian English. Schools should apply the current SCSA International entry and language guidance for their setting.",
        ],
        image: "/assets/international-overview.png",
        imageAlt: "Western Australian international education overview",
      },
      {
        kicker: "Eight learning areas",
        title: "Distinct disciplines. Shared capabilities.",
        body: [
          "The curriculum gives each learning area its own knowledge and practices while supporting students to make connections across disciplines.",
        ],
        bullets: learningAreas,
      },
      {
        kicker: "Assessment and moderation",
        title: "Evidence makes progress visible.",
        body: [
          "Teachers gather evidence through classroom tasks, projects, performances, tests and observations. Moderation supports comparable judgements, while clear reporting shows achievement and next steps.",
        ],
        note: "Delivery hours and reporting requirements should follow the current year-level syllabus and SCSA International documentation.",
      },
    ],
    related: ["/kindergarten/", "/wace/", "/wam/"],
  },
  {
    slug: "wace",
    title: "WACE International",
    shortTitle: "WACE",
    eyebrow: "Years 11–12",
    intro:
      "A two-year senior secondary program combining school-based assessment, external examinations and formal reporting.",
    description:
      "WACE International entry, courses, assessment, examinations, certification and completion requirements.",
    sourceUrl: "https://waen.com.au/wace/",
    status: "source-derived",
    theme: "dusk",
    sections: [
      {
        kicker: "Senior pathway",
        title: "Two years of purposeful depth.",
        body: [
          "WACE International is designed for Years 11 and 12. Students enter with appropriate Year 10 preparation and the academic English needed to participate in their chosen courses.",
          "Course selection should reflect student strengths, WACE completion requirements and future-study intentions. Each semester-long unit includes 55 contact hours.",
        ],
        image: "/assets/curriculum-wace.png",
        imageAlt: "WACE International course structure graphic",
      },
      {
        kicker: "Assessment",
        title: "School evidence and external examination.",
        body: [
          "Schools develop assessment programs from course requirements and submit results for moderation. For ATAR courses, final marks bring school-based assessment and the ATAR examination together under the applicable SCSA rules.",
          "Textbooks and resources support a course, but schools remain responsible for teaching the published syllabus and assessment requirements.",
        ],
      },
      {
        kicker: "Certification",
        title: "A complete record of senior learning.",
        body: [
          "Published outcomes can include the Western Australian Certificate of Education, a Western Australian Statement of Student Achievement and, where applicable, an Australian Tertiary Admission Rank calculated through TISC.",
        ],
        bullets: [
          "Meet the current WACE breadth and depth requirements",
          "Meet the required achievement standard",
          "Demonstrate the applicable literacy and numeracy standard",
          "Complete the required assessment and examination program",
          "Eligibility for Year 12 exhibitions and awards is governed by current rules",
        ],
        note: "Always use current SCSA International and TISC requirements when planning a student program.",
      },
    ],
    related: ["/wam/", "/future-study/", "/support/"],
  },
  {
    slug: "wam",
    title: "WAM International",
    shortTitle: "WAM",
    eyebrow: "A one-year Year 12 pathway",
    intro:
      "A focused pre-university program for Year 12, with structured courses, school assessment, moderation and pathway planning.",
    description:
      "WAM International program structure, entry, course delivery, assessment and WACE requirements.",
    sourceUrl: "https://waen.com.au/wam/",
    status: "source-derived",
    theme: "night",
    sections: [
      {
        kicker: "Focused progression",
        title: "A complete senior year, deliberately structured.",
        body: [
          "WAM International is presented as a one-year Year 12 pre-university program and a pathway to the WACE. Students require suitable prior learning and English proficiency for course delivery in Standard Australian English.",
          "Course choices should be made against current completion requirements and intended post-school pathways. Each semester-long unit includes 55 contact hours.",
        ],
        image: "/assets/curriculum-wam.png",
        imageAlt: "WAM International course table",
      },
      {
        kicker: "Assessment and moderation",
        title: "School-developed evidence, held to shared standards.",
        body: [
          "Schools develop assessment programs from the relevant course documents. Moderation supports consistent standards across schools, and resources or textbooks must remain aligned with the published syllabus.",
        ],
      },
      {
        kicker: "Requirements",
        title: "Breadth, depth, achievement and readiness.",
        body: [
          "Students must meet the current WACE breadth and depth, achievement, literacy and numeracy requirements that apply to their program. ATAR calculation, where relevant, is administered through TISC.",
        ],
        note: "Confirm all current WAM, WACE and ATAR rules with SCSA International and TISC before enrolment.",
      },
    ],
    related: ["/wace/", "/future-study/", "/support/"],
  },
  {
    slug: "future-study",
    title: "Future Study",
    shortTitle: "Future Study",
    eyebrow: "The next horizon",
    intro:
      "Explore current university, pathway and English-language study options in Western Australia, including the possibilities of studying in Perth.",
    description:
      "Future study pathways, Perth and Western Australian higher education connections.",
    sourceUrl: "https://waen.com.au/future-study/",
    status: "source-derived",
    theme: "night",
    sections: [
      {
        kicker: "Western Australia",
        title: "A place to study, connect and grow.",
        body: [
          "Western Australia offers universities, pathway providers and English-language colleges across a diverse education sector. Perth combines an international student community with access to industry, culture and the natural environment.",
          "Students should compare current entry requirements, course accreditation, fees, visas and support directly with official providers before making a decision.",
        ],
        image: "/assets/hero-study.webp",
        imageAlt: "Students learning and playing on a contemporary campus",
      },
      {
        kicker: "Connections",
        title: "Turn information into a considered pathway.",
        body: [
          "WAEN’s published future-study role includes helping curriculum schools connect with visiting Western Australian institutions and directing students toward current study information.",
        ],
        bullets: [
          "University and pathway options",
          "English-language preparation",
          "Course and entry-requirement research",
          "Institution visits and school connections",
          "Current information from StudyPerth and official providers",
        ],
        note: "Historical copy referenced 2019. This rebuild intentionally directs visitors to current provider information instead.",
      },
    ],
    related: ["/wace/", "/wam/", "/contact-us/"],
  },
  {
    slug: "curriculum-support",
    title: "Curriculum Support",
    shortTitle: "Curriculum Support",
    eyebrow: "From framework to classroom",
    intro:
      "Practical support for schools and teachers implementing Western Australian curriculum pathways in Pakistan.",
    description:
      "Curriculum implementation, professional learning, lesson planning and assessment support.",
    sourceUrl: "https://waen.com.au/curriculum-support/",
    status: "source-derived",
    theme: "day",
    sections: [
      {
        kicker: "Implementation",
        title: "A curriculum becomes real through teacher practice.",
        body: [
          "WAEN supports schools as they interpret curriculum requirements, plan coherent learning and build assessment programs. The emphasis is on critical thinking, creativity, practical skill and visible progress.",
        ],
        image: "/assets/service-curriculum.webp",
        imageAlt: "Students taking part in a curriculum activity",
      },
      {
        kicker: "Educator support",
        title: "Tools, dialogue and professional confidence.",
        body: [
          "Support can include professional development, lesson-planning guidance, assessment tools, interactive resources and help connecting classroom practice to published requirements.",
        ],
        bullets: [
          "Curriculum mapping and implementation planning",
          "Professional learning for educators",
          "Lesson and unit planning support",
          "Assessment design and moderation guidance",
          "Interactive teaching resources",
        ],
      },
    ],
    related: ["/support/", "/k-10/", "/contact-us/"],
  },
  {
    slug: "language-learning",
    title: "Language Learning",
    shortTitle: "Language Learning",
    eyebrow: "Communication in motion",
    intro:
      "English learning that builds accuracy, confidence and practical communication for study, work and everyday life.",
    description:
      "English language learning, communication practice, digital tools and personalised guidance.",
    sourceUrl: "https://waen.com.au/language-learning/",
    status: "source-derived",
    theme: "dusk",
    sections: [
      {
        kicker: "Real communication",
        title: "Grammar and vocabulary are the beginning, not the end.",
        body: [
          "WAEN’s language-learning approach combines core language knowledge with interactive lessons and real-world application. Learners practise listening, speaking, reading and writing in purposeful contexts.",
        ],
        image: "/assets/service-language.webp",
        imageAlt: "Students working together during a language-learning activity",
      },
      {
        kicker: "Learning environment",
        title: "Practice, feedback, repeat.",
        body: [
          "Digital tools, multimedia resources, modern teaching methods and opportunities to interact with proficient English speakers can make language learning more immediate and personal.",
        ],
        bullets: [
          "Practical communication",
          "Interactive and multimedia learning",
          "Personalised feedback and guidance",
          "Preparation for higher education and careers",
          "Confidence for cross-cultural connection",
        ],
      },
    ],
    related: ["/cultural-exchange/", "/future-study/", "/contact-us/"],
  },
  {
    slug: "educational-partnerships",
    title: "Educational Partnerships",
    shortTitle: "Partnerships",
    eyebrow: "Build more together",
    intro:
      "Connections between schools, universities and education institutions that make knowledge, resources and opportunity travel further.",
    description:
      "Educational partnerships, educator collaboration, joint initiatives and cross-border learning.",
    sourceUrl: "https://waen.com.au/educational-partnerships/",
    status: "source-derived",
    theme: "mint",
    sections: [
      {
        kicker: "Collaboration",
        title: "Different institutions. A shared learning purpose.",
        body: [
          "WAEN brings education organisations into dialogue around curriculum practice, teaching improvement and student opportunity. The goal is practical collaboration grounded in clear educational standards.",
        ],
        image: "/assets/service-partnerships.webp",
        imageAlt: "Students and educators collaborating",
      },
      {
        kicker: "Shared work",
        title: "Partnerships grow through what people do.",
        body: [
          "Possible activities include educator exchange, professional development, joint projects, research initiatives and cultural programs. Every partnership should have confirmed participants, responsibilities and outcomes before it is announced.",
        ],
        bullets: [
          "Shared knowledge and resources",
          "Educator learning and teaching-method improvement",
          "Joint projects and research initiatives",
          "Cross-border collaboration",
          "Exchange and professional-growth programs",
        ],
      },
    ],
    related: ["/cultural-exchange/", "/curriculum-support/", "/contact-us/"],
  },
  {
    slug: "cultural-exchange",
    title: "Cultural Exchange",
    shortTitle: "Cultural Exchange",
    eyebrow: "Difference becomes understanding",
    intro:
      "Learning experiences that invite students and educators to encounter new perspectives, languages and ways of life.",
    description:
      "Cultural exchange events, language programs, guest speakers and institutional collaboration.",
    sourceUrl: "https://waen.com.au/cultural-exchange/",
    status: "source-derived",
    theme: "dusk",
    sections: [
      {
        kicker: "Intercultural learning",
        title: "The world becomes more legible when we meet.",
        body: [
          "WAEN’s cultural-exchange work promotes diversity, intercultural understanding and thoughtful engagement with global issues. Activities are designed to move beyond display toward genuine conversation and learning.",
        ],
        image: "/assets/service-culture.webp",
        imageAlt: "Students participating in a cultural exchange activity",
      },
      {
        kicker: "Formats",
        title: "Many ways to cross a boundary.",
        body: [
          "Programs may take the form of events, workshops, festivals, language exchange, international guest speakers or collaboration between institutions.",
        ],
        bullets: [
          "Cultural events and workshops",
          "Language-exchange programs",
          "International guest speakers",
          "Institutional partnerships",
          "Global issues and critical thinking",
        ],
      },
    ],
    related: ["/language-learning/", "/educational-partnerships/", "/contact-us/"],
  },
  {
    slug: "certification-and-recognition-in-pakistan",
    title: "Certification & Recognition in Pakistan",
    shortTitle: "Certification & Recognition",
    eyebrow: "Use current official requirements",
    intro:
      "Certification, tertiary admission and equivalence are separate processes. Students and schools should confirm each one with the responsible authority before making a decision.",
    description:
      "Current-information guidance for WACE certification, ATAR, tertiary admission and recognition in Pakistan.",
    sourceUrl:
      "https://waen.com.au/faqs/certification-and-recognition-in-pakistan/",
    status: "verify",
    theme: "mint",
    sections: [
      {
        kicker: "Certification",
        title: "Know which document answers which question.",
        body: [
          "Under the published WACE pathway, eligible students may receive the Western Australian Certificate of Education and a Western Australian Statement of Student Achievement. An Australian Tertiary Admission Rank, where applicable, is calculated through TISC for tertiary admission purposes.",
          "These documents have different functions. A qualification, a record of achievement, an admission rank and an equivalence decision should not be treated as interchangeable.",
        ],
      },
      {
        kicker: "Recognition and equivalence",
        title: "Confirm the current decision at its source.",
        body: [
          "Legacy WAEN pages contain recognition and equivalence wording that the migration audit marked for independent verification. This rebuild does not republish those claims as settled fact.",
          "Schools and families should request current written guidance from SCSA International, TISC, the intended education provider and the relevant Pakistani recognition or equivalence authority.",
        ],
        bullets: [
          "Confirm the student’s exact program and course combination",
          "Ask which certificate or statement will be issued",
          "Check tertiary entry directly with the intended provider",
          "Check Pakistani equivalence through the current responsible authority",
          "Retain written advice and current official links",
        ],
        note: "WAEN can help explain its published pathways, but only the responsible authority can issue a current recognition or equivalence decision.",
      },
    ],
    related: ["/wace/", "/wam/", "/contact-us/"],
  },
  {
    slug: "support",
    title: "School Support",
    shortTitle: "Support",
    eyebrow: "No school implements alone",
    intro:
      "Curriculum professionals, support materials, professional learning and evidence-informed guidance for approved international schools.",
    description:
      "Syllabuses, work samples, professional learning, examinations, reviews and school support.",
    sourceUrl: "https://waen.com.au/support/",
    status: "source-derived",
    theme: "mint",
    sections: [
      {
        kicker: "Practical support",
        title: "Resources are strongest when people make sense of them together.",
        body: [
          "The source material describes support that includes syllabuses and teaching materials, annotated work samples, specialist advice, external examinations, reviews, visits and analysis of school data.",
          "Induction and ongoing professional learning help educators understand expectations and apply them consistently. Experienced curriculum professionals may be assigned to support participating schools.",
        ],
        image: "/assets/network-schools.png",
        imageAlt: "Illustration of a connected school network",
      },
      {
        kicker: "How support works",
        title: "Listen, diagnose, build capability.",
        body: [
          "Effective support responds to a school’s context while protecting curriculum and assessment standards.",
        ],
        bullets: [
          "Syllabuses and curriculum-support materials",
          "Annotated samples of student work",
          "Specialist curriculum and assessment advice",
          "External examination arrangements",
          "School reviews, visits and data analysis",
          "Induction and professional learning",
        ],
      },
      {
        kicker: "Principles",
        title: "Opportunity with rigour.",
        body: [
          "WAEN’s source material frames support around access to high-quality education, fairness and rigour, partnership, and practical learning for life beyond school.",
        ],
        note: "Approval and service arrangements should be confirmed for each school with WAEN and SCSA International.",
      },
    ],
    related: ["/curriculum-support/", "/what-is-scsa/", "/contact-us/"],
  },
  {
    slug: "our-team",
    title: "Leadership",
    shortTitle: "Our Team",
    eyebrow: "People behind the network",
    intro:
      "WAEN’s current published leadership team brings together organisational direction, institutional development and academic quality.",
    description:
      "Meet the current Western Australian Education Network leadership team.",
    sourceUrl: "https://waen.com.au/our-team/",
    status: "source-derived",
    theme: "night",
    sections: [],
    related: ["/what-is-waen/", "/contact-us/"],
  },
];

export const pageBySlug = Object.fromEntries(
  pages.map((page) => [page.slug, page]),
) as Record<string, PageRecord>;

export const redirectMap: Record<string, string> = {
  "/programs/": "/what-is-waen/",
  "/about-us/": "/what-is-waen/",
  "/what-is-the-waen/": "/what-is-waen/",
  "/home-page-4/": "/",
  "/australian-education-in-pakistan/": "/what-is-waen/",
  "/what-is-process-for-invester/": "/",
  "/what-is-process-for-invester-visa/": "/",
  "/kindergarten-year-2/": "/kindergarten/",
  "/k-10-curriculum/": "/k-10/",
  "/free-consultant/": "/contact-us/",
  "/author/": "/",
};
