// ============================================================================
// WAEN OPPORTUNITIES — LOCKED SOURCE CONTENT
// Preserved verbatim in exact order without omissions or alterations.
// ============================================================================

export interface ParentOption {
  title: string;
  desc: string;
}

export interface UniversityField {
  field: string;
  desc: string;
}

export interface StudentOption {
  title: string;
  desc: string;
}

export interface WacePathway {
  id: string;
  name: string;
  desc: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  number: string;
  title: string;
  questions: FAQItem[];
}

export const PARENTS_CONTENT = {
  hero: {
    headline: "International Education. Opportunities at Home and Abroad.",
    paragraphs: [
      "Choosing an international curriculum is also a decision about your child's future educational options.",
      "The Western Australian Curriculum offers a structured journey from foundational learning to senior secondary qualifications, with pathways that can support further education in Pakistan and internationally.",
    ],
  },
  section1: {
    number: "01",
    title: "AFTER YEAR 10 — OPTIONS IN PAKISTAN",
    subtitle: "International Learning. Local Academic Progression.",
    intro:
      "Students completing the prescribed Western Australian Year 10 programme may qualify for SSC (Science Group) equivalence through IBCC.",
    leadSentence: "Subject to equivalence and admission requirements, students can consider:",
    options: [
      {
        title: "WACE Years 11–12",
        desc: "Continue within the Western Australian senior secondary system.",
      },
      {
        title: "FSc or ICS",
        desc: "Apply to Pakistani intermediate programmes, subject to institutional eligibility and subject requirements.",
      },
      {
        title: "Other Intermediate Pathways",
        desc: "Explore relevant HSSC-level programmes offered by Pakistani institutions.",
      },
    ] as ParentOption[],
    conclusion:
      "This allows families to evaluate local and international senior secondary options after Year 10.",
  },
  section2: {
    number: "02",
    title: "AFTER WACE — HIGHER EDUCATION IN PAKISTAN",
    subtitle: "A Qualification with Local Progression Pathways.",
    intro:
      "WACE students who satisfy IBCC's prescribed subject and assessment requirements may seek HSSC equivalence in the relevant academic group.",
    fieldsIntro: "This can support applications to Pakistani universities in fields including:",
    fields: [
      {
        field: "Pre-Medical",
        desc: "Medicine, dentistry and related health sciences.",
      },
      {
        field: "Pre-Engineering",
        desc: "Engineering and applied sciences.",
      },
      {
        field: "Computer Science",
        desc: "Computing and technology-related degrees.",
      },
      {
        field: "Business",
        desc: "Commerce, finance, accounting and management.",
      },
    ] as UniversityField[],
    qualifier:
      "Admission remains subject to the university's requirements, relevant entry examinations and applicable professional regulations.",
  },
  section3: {
    number: "03",
    title: "OPPORTUNITIES BEYOND PAKISTAN",
    subtitle: "Keeping International University Options Open.",
    paragraphs: [
      "WACE supports applications to universities in Australia and other countries.",
      "Students pursuing eligible ATAR courses may obtain an Australian Tertiary Admission Rank, used by Australian universities in undergraduate selection.",
      "Universities may also offer scholarships based on academic achievement, eligibility and programme-specific conditions.",
    ],
  },
  section4: {
    number: "04",
    title: "MAKING INFORMED EDUCATION DECISIONS",
    subtitle: "Plan Early. Preserve Future Choices.",
    paragraphs: [
      "For families considering medicine, engineering, computing or business, subject selection in Years 11 and 12 is particularly important.",
      "Choosing the appropriate courses can help students work towards both their intended university admission requirements and the relevant IBCC equivalence pathway.",
    ],
  },
  cta: {
    headline: "YOUR CHILD'S FUTURE DESERVES INFORMED CHOICES.",
    description:
      "Understand how Western Australian Curriculum connects school achievement with opportunities in Pakistan and internationally.",
    buttons: [
      { label: "Explore Student Opportunities", href: "/opportunities/students/" },
      { label: "Understand IBCC Equivalence", href: "/certification-and-recognition-in-pakistan/" },
    ],
  },
};

export const STUDENTS_CONTENT = {
  hero: {
    headline: "Your Subjects. Your Qualification. Your Future.",
    paragraphs: [
      "The Western Australian Curriculum allows students to build their academic interests into a defined pathway towards further study.",
      "Whether your ambition is to study in Pakistan, Australia or another country, your subject choices and senior secondary results play an important role in determining your options.",
    ],
  },
  section1: {
    number: "01",
    title: "YOUR OPTIONS AFTER YEAR 10",
    subtitle: "Choose Your Next Academic Direction.",
    intro: "After completing Western Australian Year 10, eligible students can explore:",
    options: [
      {
        title: "WACE Years 11–12",
        desc: "Continue towards a Western Australian senior secondary qualification.",
      },
      {
        title: "FSc Pre-Medical or Pre-Engineering",
        desc: "Pursue relevant Pakistani intermediate pathways.",
      },
      {
        title: "ICS",
        desc: "Explore computer science and technology-oriented intermediate studies.",
      },
      {
        title: "Other HSSC Programmes",
        desc: "Consider alternative academic streams offered by Pakistani institutions.",
      },
    ] as StudentOption[],
    note: "Progression into Pakistani programmes depends on SSC equivalence and the receiving institution's admission criteria.",
  },
  section2: {
    number: "02",
    title: "CHOOSE YOUR WACE PATHWAY",
    subtitle: "Align Your Subjects with Your Ambitions.",
    intro: "IBCC identifies four WACE subject pathways for HSSC equivalence:",
    pathways: [
      {
        id: "pre-medical",
        name: "Pre-Medical",
        desc: "Biology, Chemistry, Physics and other prescribed subjects for students considering medicine and healthcare.",
        iconName: "Stethoscope",
      },
      {
        id: "pre-engineering",
        name: "Pre-Engineering",
        desc: "Mathematics Methods, Physics, Chemistry and additional prescribed subjects for engineering-related ambitions.",
        iconName: "Cpu",
      },
      {
        id: "computer-science",
        name: "Computer Science",
        desc: "Computer Science, Mathematics Methods, Physics and other prescribed subjects for computing-related studies.",
        iconName: "Code2",
      },
      {
        id: "business",
        name: "Business",
        desc: "Business Management and Enterprise, Economics, Accounting and Finance, and additional prescribed subjects for business-related studies.",
        iconName: "Briefcase",
      },
    ] as WacePathway[],
    closing: "Each pathway also includes EAL/D and specific subject-selection requirements.",
  },
  section3: {
    number: "03",
    title: "STUDY AT UNIVERSITIES IN PAKISTAN",
    subtitle: "International Qualification. Pakistani University Pathways.",
    paragraphs: [
      "With the appropriate WACE subject combination and IBCC HSSC equivalence, eligible students may apply for undergraduate programmes in Pakistan.",
      "Potential fields include medicine, engineering, computer science, business, finance and related disciplines.",
      "Students must satisfy university-specific eligibility, merit and admission-test requirements, including MDCAT for applicable medical and dental admissions.",
    ],
  },
  section4: {
    number: "04",
    title: "STUDY IN AUSTRALIA & INTERNATIONALLY",
    subtitle: "Turn Senior Secondary Achievement into University Opportunities.",
    paragraphs: [
      "WACE provides a recognised basis for applications to Australian and international higher education institutions.",
      "For eligible students, ATAR supports admission to Australian universities and courses with competitive entry requirements.",
      "Students may also explore academic scholarships, tuition-fee reductions and other awards offered by participating universities.",
    ],
  },
  section5: {
    number: "05",
    title: "SCHOLARSHIPS & FUTURE OPPORTUNITIES",
    subtitle: "Academic Achievement Can Open Financial Opportunities.",
    paragraphs: [
      "Australian universities offer scholarships to eligible international students based on criteria such as academic performance, nationality, course selection and admission status.",
      "Some awards provide substantial tuition support, while others offer partial fee reductions.",
      "Students should review university scholarship conditions, deadlines and course eligibility before applying.",
    ],
  },
  cta: {
    headline: "YOUR FUTURE STARTS WITH THE RIGHT PATHWAY.",
    description:
      "Explore subject combinations, university admission requirements and scholarship opportunities aligned with your goals.",
    buttons: [
      { label: "Explore WACE Pathways", href: "/wace/" },
      { label: "Discover IBCC Equivalence", href: "/certification-and-recognition-in-pakistan/" },
    ],
  },
};

export const FAQS_CONTENT = {
  hero: {
    headline: "Your Questions. Clear Answers. Informed Choices.",
    paragraphs: [
      "Explore answers to important questions about Western Australian Curriculum, qualification equivalence, university admission and future opportunities in Pakistan and abroad.",
    ],
  },
  categories: [
    {
      id: "qualifications-recognition",
      number: "01",
      title: "QUALIFICATIONS & RECOGNITION",
      questions: [
        {
          id: "q1",
          question: "Can students receive SSC equivalence after completing Western Australian Year 10?",
          answer:
            "Students who complete the prescribed Year 10 programme may be eligible for SSC equivalence through IBCC, subject to required subjects, academic records and applicable recognition conditions.",
        },
        {
          id: "q2",
          question: "Can WACE students obtain HSSC equivalence in Pakistan?",
          answer:
            "IBCC publishes an HSSC equivalence pathway for WACE students who meet the prescribed qualification and subject requirements. Equivalence is subject to IBCC's applicable approval and assessment conditions.",
        },
        {
          id: "q3",
          question: "Is WACE equivalent to A Levels or FSc?",
          answer:
            "WACE is a separate Australian senior secondary qualification. Eligible students may obtain HSSC equivalence through IBCC; this does not make WACE identical to A Levels or FSc.",
        },
      ],
    },
    {
      id: "opportunities-pakistan",
      number: "02",
      title: "OPPORTUNITIES IN PAKISTAN",
      questions: [
        {
          id: "q4",
          question: "Can students join FSc or ICS after Western Australian Year 10?",
          answer:
            "Students with the appropriate SSC equivalence may apply to Pakistani intermediate programmes, subject to the receiving institution's eligibility, subject and admission requirements.",
        },
        {
          id: "q5",
          question: "Can WACE students apply to medical universities in Pakistan?",
          answer:
            "Potentially, yes. Students must satisfy the prescribed Pre-Medical subject combination, obtain the applicable HSSC equivalence and meet PM&DC and university admission requirements, including MDCAT where required.",
        },
        {
          id: "q6",
          question: "Can WACE students apply for engineering or computer science degrees in Pakistan?",
          answer:
            "Eligible students may apply with the relevant HSSC equivalence group, required subjects and applicable university admission tests or merit criteria.",
        },
      ],
    },
    {
      id: "wace-ausmat-atar",
      number: "03",
      title: "WACE, AUSMAT & ATAR",
      questions: [
        {
          id: "q7",
          question: "What is the difference between WACE and AUSMAT?",
          answer:
            "WACE is Western Australia's senior secondary qualification. AUSMAT is a one-year programme through which eligible students undertake Western Australian Year 12 studies and may achieve WACE by satisfying the prescribed requirements.",
        },
        {
          id: "q8",
          question: "Is ATAR an examination?",
          answer:
            "No. ATAR is an Australian university admission ranking calculated from eligible senior secondary course results. It is not a separate examination or qualification.",
        },
        {
          id: "q9",
          question: "Is ATAR required to obtain WACE?",
          answer:
            "No. Students can satisfy WACE requirements through eligible course combinations without receiving an ATAR. However, many university admission pathways require an ATAR or an accepted alternative.",
        },
      ],
    },
    {
      id: "universities-scholarships",
      number: "04",
      title: "UNIVERSITIES & SCHOLARSHIPS",
      questions: [
        {
          id: "q10",
          question: "Can WACE graduates apply to Australian universities?",
          answer:
            "Yes. WACE graduates may apply to Australian universities, provided they meet the relevant admission requirements, including ATAR or alternative entry criteria and course prerequisites.",
        },
        {
          id: "q11",
          question: "Can WACE graduates apply to universities outside Australia?",
          answer:
            "Yes. Universities in other countries may consider WACE for admission, subject to their qualification recognition, entry and programme requirements.",
        },
        {
          id: "q12",
          question: "Are scholarships available to WACE graduates?",
          answer:
            "Eligible students may apply for scholarships offered by participating universities. Awards vary by academic performance, nationality, chosen programme and university-specific conditions.",
        },
        {
          id: "q13",
          question: "Does WACE guarantee university admission or a scholarship?",
          answer:
            "No. Admission and scholarship decisions are made by the relevant institutions according to their published criteria.",
        },
      ],
    },
    {
      id: "subject-selection-future",
      number: "05",
      title: "SUBJECT SELECTION & FUTURE PLANNING",
      questions: [
        {
          id: "q14",
          question: "When should students choose their intended university pathway?",
          answer:
            "Students should begin exploring their options during Years 9 and 10, particularly when considering medicine, engineering, computing or other degrees with specific subject prerequisites.",
        },
        {
          id: "q15",
          question: "Can students keep both Pakistani and international university options open?",
          answer:
            "Yes, potentially. Appropriate subject selection, successful completion of WACE and compliance with IBCC and university requirements can support applications in both Pakistan and internationally.",
        },
      ],
    },
  ] as FAQCategory[],
  cta: {
    headline: "STILL HAVE QUESTIONS ABOUT YOUR EDUCATION PATHWAY?",
    description:
      "Connect with WAEN to understand Western Australian Curriculum programmes, subject-selection considerations and relevant qualification pathways.",
    buttons: [
      { label: "Explore WACE Pathways", href: "/wace/" },
      { label: "Contact WAEN", href: "/contact-us/" },
    ],
  },
};

