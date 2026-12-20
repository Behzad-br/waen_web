// ============================================================================
// WAEN OPPORTUNITIES — LOCKED SOURCE CONTENT
// Preserved verbatim in exact order without omissions or alterations.
// ============================================================================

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

