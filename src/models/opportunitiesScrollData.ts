import type { VisualId } from "../views/pages/opportunities/OpportunityVisuals";

export type Audience = "parents" | "students";

export interface OppItem {
  title: string;
  text: string;
}

export interface ScholarshipInfo {
  award: { title: string; highlight: string; text: string };
  beyond: { title: string; text: string; listIntro: string; list: string[] };
  rewarding: { title: string; text: string };
  closing: string;
  disclaimer: string;
}
export interface OppChapter {
  num: string;
  kicker: string;
  title: string;
  lead: string[];
  itemsIntro?: string;
  items?: OppItem[];
  layout?: "list" | "grid" | "pathways" | "scholarships";
  scholarships?: ScholarshipInfo;
  note?: string;
  visual?: VisualId;
}

export interface OppCta {
  kicker: string;
  title: string;
  text: string;
  links: { label: string; href: string }[];
}

export interface OppAudiencePage {
  id: Audience;
  eyebrow: string;
  titleLines: string[];
  intro: string[];
  chapters: OppChapter[];
  cta: OppCta;
}

export const parentsPage: OppAudiencePage = {
  id: "parents",
  eyebrow: "Opportunities · For Parents",
  titleLines: ["International Education.", "Opportunities at Home", "and Abroad."],
  intro: [
    "Choosing an international curriculum is also a decision about your child's future educational options.",
    "The Western Australian Curriculum offers a structured journey from foundational learning to senior secondary qualifications, with pathways that can support further education in Pakistan and internationally.",
  ],
  chapters: [
    {
      num: "01",
      kicker: "After Year 10 — Options in Pakistan",
      title: "International Learning. Local Academic Progression.",
      lead: [
        "Students completing the prescribed Western Australian Year 10 programme may qualify for SSC (Science Group) equivalence through IBCC.",
      ],
      itemsIntro: "Subject to equivalence and admission requirements, students can consider:",
      layout: "list",
      items: [
        { title: "WACE Years 11–12", text: "Continue within the Western Australian senior secondary system." },
        { title: "FSc or ICS", text: "Apply to Pakistani intermediate programmes, subject to institutional eligibility and subject requirements." },
        { title: "Other Intermediate Pathways", text: "Explore relevant HSSC-level programmes offered by Pakistani institutions." },
      ],
      note: "This allows families to evaluate local and international senior secondary options after Year 10.",
      visual: "branch-parents",
    },
    {
      num: "02",
      kicker: "After WACE — Higher Education in Pakistan",
      title: "A Qualification with Local Progression Pathways.",
      lead: [
        "WACE students who satisfy IBCC's prescribed subject and assessment requirements may seek HSSC equivalence in the relevant academic group.",
      ],
      itemsIntro: "This can support applications to Pakistani universities in fields including:",
      layout: "grid",
      items: [
        { title: "Pre-Medical", text: "Medicine, dentistry and related health sciences." },
        { title: "Pre-Engineering", text: "Engineering and applied sciences." },
        { title: "Computer Science", text: "Computing and technology-related degrees." },
        { title: "Business", text: "Commerce, finance, accounting and management." },
      ],
      note: "Admission remains subject to the university's requirements, relevant entry examinations and applicable professional regulations.",
      visual: "fields",
    },
    {
      num: "03",
      kicker: "Opportunities Beyond Pakistan",
      title: "Keeping International University Options Open.",
      lead: [
        "WACE supports applications to universities in Australia and other countries.",
        "Students pursuing eligible ATAR courses may obtain an Australian Tertiary Admission Rank, used by Australian universities in undergraduate selection.",
        "Universities may also offer scholarships based on academic achievement, eligibility and programme-specific conditions.",
      ],
      visual: "globe",
    },
    {
      num: "04",
      kicker: "Making Informed Education Decisions",
      title: "Plan Early. Preserve Future Choices.",
      lead: [
        "For families considering medicine, engineering, computing or business, subject selection in Years 11 and 12 is particularly important.",
        "Choosing the appropriate courses can help students work towards both their intended university admission requirements and the relevant IBCC equivalence pathway.",
      ],
      visual: "plan",
    },
  ],
  cta: {
    kicker: "Your child's future deserves informed choices.",
    title: "Your child's future deserves informed choices.",
    text: "Understand how Western Australian Curriculum connects school achievement with opportunities in Pakistan and internationally.",
    links: [
      { label: "Explore Student Opportunities", href: "/opportunities/students/" },
      { label: "Understand IBCC Equivalence", href: "/pathways/" },
    ],
  },
};

export const studentsPage: OppAudiencePage = {
  id: "students",
  eyebrow: "Opportunities · For Students",
  titleLines: ["Your Subjects.", "Your Qualification.", "Your Future."],
  intro: [
    "The Western Australian Curriculum allows students to build their academic interests into a defined pathway towards further study.",
    "Whether your ambition is to study in Pakistan, Australia or another country, your subject choices and senior secondary results play an important role in determining your options.",
  ],
  chapters: [
    {
      num: "01",
      kicker: "Your Options After Year 10",
      title: "Choose Your Next Academic Direction.",
      lead: ["After completing Western Australian Year 10, eligible students can explore:"],
      layout: "list",
      items: [
        { title: "WACE Years 11–12", text: "Continue towards a Western Australian senior secondary qualification." },
        { title: "FSc Pre-Medical or Pre-Engineering", text: "Pursue relevant Pakistani intermediate pathways." },
        { title: "ICS", text: "Explore computer science and technology-oriented intermediate studies." },
        { title: "Other HSSC Programmes", text: "Consider alternative academic streams offered by Pakistani institutions." },
      ],
      note: "Progression into Pakistani programmes depends on SSC equivalence and the receiving institution's admission criteria.",
      visual: "branch-students",
    },
    {
      num: "02",
      kicker: "Choose Your WACE Pathway",
      title: "Align Your Subjects with Your Ambitions.",
      lead: ["IBCC identifies four WACE subject pathways for HSSC equivalence:"],
      layout: "pathways",
      items: [
        { title: "Pre-Medical", text: "Biology, Chemistry, Physics and other prescribed subjects for students considering medicine and healthcare." },
        { title: "Pre-Engineering", text: "Mathematics Methods, Physics, Chemistry and additional prescribed subjects for engineering-related ambitions." },
        { title: "Computer Science", text: "Computer Science, Mathematics Methods, Physics and other prescribed subjects for computing-related studies." },
        { title: "Business", text: "Business Management and Enterprise, Economics, Accounting and Finance, and additional prescribed subjects for business-related studies." },
      ],
      note: "Each pathway also includes EAL/D and specific subject-selection requirements.",
    },
    {
      num: "03",
      kicker: "Study at Universities in Pakistan",
      title: "International Qualification. Pakistani University Pathways.",
      lead: [
        "With the appropriate WACE subject combination and IBCC HSSC equivalence, eligible students may apply for undergraduate programmes in Pakistan.",
        "Potential fields include medicine, engineering, computer science, business, finance and related disciplines.",
      ],
      note: "Students must satisfy university-specific eligibility, merit and admission-test requirements, including MDCAT for applicable medical and dental admissions.",
      visual: "university",
    },
    {
      num: "04",
      kicker: "Study in Australia & Internationally",
      title: "Turn Senior Secondary Achievement into University Opportunities.",
      lead: [
        "WACE provides a recognised basis for applications to Australian and international higher education institutions.",
        "For eligible students, ATAR supports admission to Australian universities and courses with competitive entry requirements.",
        "Students may also explore academic scholarships, tuition-fee reductions and other awards offered by participating universities.",
      ],
      visual: "atar",
    },
    {
      num: "05",
      kicker: "GLOBAL AMBITIONS. EXCEPTIONAL SCHOLARSHIPS.",
      title: "One international qualification. A world of opportunities.",
      lead: [],
      layout: "scholarships",
      scholarships: {
        award: {
          title: "Up to AUD 50,000 in Scholarships",
          highlight: "AUD 50,000",
          text: "Through the Western Australian Premier’s WACE Scholarship, high-achieving international WACE graduates can compete for government-funded scholarships of AUD 30,000 and AUD 50,000 to pursue higher education in Western Australia.",
        },
        beyond: {
          title: "Scholarship Opportunities Beyond Australia",
          text: "With an internationally recognised qualification and a competitive academic profile, WACE graduates can explore prestigious scholarship opportunities at universities across the United Kingdom, United States, Canada, Europe, New Zealand and beyond.",
          listIntro: "These opportunities may include:",
          list: [
            "Academic excellence and merit-based scholarships",
            "Partial to 100% tuition fee scholarships",
            "Fully funded undergraduate scholarships",
            "Leadership and talent-based awards",
            "Accommodation and living expense support",
          ],
        },
        rewarding: {
          title: "Rewarding Achievement. Reducing Financial Barriers.",
          text: "WACE offers students the opportunity to transform academic achievement into global university opportunities while potentially reducing the financial burden of international education on families.",
        },
        closing: "Your child's potential deserves a world without boundaries.",
        disclaimer: "All scholarships are competitive and subject to academic achievement, institutional eligibility criteria and availability.",
      },
    },  ],
  cta: {
    kicker: "Your future starts with the right pathway.",
    title: "Your future starts with the right pathway.",
    text: "Explore subject combinations, university admission requirements and scholarship opportunities aligned with your goals.",
    links: [
      { label: "Explore WACE Pathways", href: "/wace/" },
      { label: "Discover IBCC Equivalence", href: "/pathways/" },
    ],
  },
};

export interface FaqGroup {
  num: string;
  title: string;
  items: { q: string; a: string }[];
}

export const faqIntro = {
  eyebrow: "Opportunities · Frequently Asked Questions",
  titleLines: ["Your Questions.", "Clear Answers.", "Informed Choices."],
  intro:
    "Explore answers to important questions about Western Australian Curriculum, qualification equivalence, university admission and future opportunities in Pakistan and abroad.",
};

export const faqGroups: FaqGroup[] = [
  {
    num: "01",
    title: "Qualifications & Recognition",
    items: [
      {
        q: "Can students receive SSC equivalence after completing Western Australian Year 10?",
        a: "Students who complete the prescribed Year 10 programme may be eligible for SSC equivalence through IBCC, subject to required subjects, academic records and applicable recognition conditions.",
      },
      {
        q: "Can WACE students obtain HSSC equivalence in Pakistan?",
        a: "IBCC publishes an HSSC equivalence pathway for WACE students who meet the prescribed qualification and subject requirements. Equivalence is subject to IBCC's applicable approval and assessment conditions.",
      },
      {
        q: "Is WACE equivalent to A Levels or FSc?",
        a: "WACE is a separate Australian senior secondary qualification. Eligible students may obtain HSSC equivalence through IBCC; this does not make WACE identical to A Levels or FSc.",
      },
    ],
  },
  {
    num: "02",
    title: "Opportunities in Pakistan",
    items: [
      {
        q: "Can students join FSc or ICS after Western Australian Year 10?",
        a: "Students with the appropriate SSC equivalence may apply to Pakistani intermediate programmes, subject to the receiving institution's eligibility, subject and admission requirements.",
      },
      {
        q: "Can WACE students apply to medical universities in Pakistan?",
        a: "Potentially, yes. Students must satisfy the prescribed Pre-Medical subject combination, obtain the applicable HSSC equivalence and meet PM&DC and university admission requirements, including MDCAT where required.",
      },
      {
        q: "Can WACE students apply for engineering or computer science degrees in Pakistan?",
        a: "Eligible students may apply with the relevant HSSC equivalence group, required subjects and applicable university admission tests or merit criteria.",
      },
    ],
  },
  {
    num: "03",
    title: "WACE, AUSMAT & ATAR",
    items: [
      {
        q: "What is the difference between WACE and AUSMAT?",
        a: "WACE is Western Australia's senior secondary qualification. AUSMAT is a one-year programme through which eligible students undertake Western Australian Year 12 studies and may achieve WACE by satisfying the prescribed requirements.",
      },
      {
        q: "Is ATAR an examination?",
        a: "No. ATAR is an Australian university admission ranking calculated from eligible senior secondary course results. It is not a separate examination or qualification.",
      },
      {
        q: "Is ATAR required to obtain WACE?",
        a: "No. Students can satisfy WACE requirements through eligible course combinations without receiving an ATAR. However, many university admission pathways require an ATAR or an accepted alternative.",
      },
    ],
  },
  {
    num: "04",
    title: "Universities & Scholarships",
    items: [
      {
        q: "Can WACE graduates apply to Australian universities?",
        a: "Yes. WACE graduates may apply to Australian universities, provided they meet the relevant admission requirements, including ATAR or alternative entry criteria and course prerequisites.",
      },
      {
        q: "Can WACE graduates apply to universities outside Australia?",
        a: "Yes. Universities in other countries may consider WACE for admission, subject to their qualification recognition, entry and programme requirements.",
      },
      {
        q: "Are scholarships available to WACE graduates?",
        a: "Eligible students may apply for scholarships offered by participating universities. Awards vary by academic performance, nationality, chosen programme and university-specific conditions.",
      },
      {
        q: "Does WACE guarantee university admission or a scholarship?",
        a: "No. Admission and scholarship decisions are made by the relevant institutions according to their published criteria.",
      },
    ],
  },
  {
    num: "05",
    title: "Subject Selection & Future Planning",
    items: [
      {
        q: "When should students choose their intended university pathway?",
        a: "Students should begin exploring their options during Years 9 and 10, particularly when considering medicine, engineering, computing or other degrees with specific subject prerequisites.",
      },
      {
        q: "Can students keep both Pakistani and international university options open?",
        a: "Yes, potentially. Appropriate subject selection, successful completion of WACE and compliance with IBCC and university requirements can support applications in both Pakistan and internationally.",
      },
    ],
  },
];

export const faqCta: OppCta = {
  kicker: "Still have questions?",
  title: "Still have questions about your education pathway?",
  text: "Connect with WAEN to understand Western Australian Curriculum programmes, subject-selection considerations and relevant qualification pathways.",
  links: [
    { label: "Explore WACE Pathways", href: "/wace/" },
    { label: "Contact WAEN", href: "/contact-us/" },
  ],
};
