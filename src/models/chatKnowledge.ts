// What the site assistant knows. Every answer comes from text published on this website.
import { contact, learningAreas, team } from "./content";
import { FAQS_CONTENT } from "./opportunitiesContent";

/** WhatsApp number with country code, digits only. */
export const WHATSAPP_NUMBER: string = "923095500000";

export interface Reply {
  text: string;
  links?: { label: string; to: string }[];
}

interface Topic extends Reply {
  keywords: string[];
}

const phones = contact.offices.map((o) => `• ${o.city} (${o.label}): ${o.phone}`).join("\n");
const addresses = contact.offices.map((o) => `• ${o.city}: ${o.address}`).join("\n");
const toContact = { label: "Contact page", to: "/contact-us/" };

const topics: Topic[] = [
  {
    keywords: ["hi", "hello", "hey", "salam", "assalam", "assalamualaikum", "aoa"],
    text: "Hello! Ask me about WAEN, WACE, AUSMAT, IBCC equivalence, the curriculum, schools or how to contact us.",
  },
  {
    keywords: ["contact", "phone", "number", "call", "email", "mail", "rabta", "raabta", "helpline", "whatsapp"],
    text: `You can reach WAEN here:\n${phones}\n• Email: ${contact.email}`,
    links: [toContact],
  },
  {
    keywords: ["office", "offices", "address", "location", "where", "kahan", "kidhar", "daftar", "branch", "gujranwala", "lahore", "islamabad"],
    text: `Our offices:\n${addresses}`,
    links: [toContact],
  },
  {
    keywords: ["hours", "timing", "timings", "time", "open", "waqt", "weekend", "sunday", "saturday"],
    text: `Office hours:\n${contact.hours.map((h) => `• ${h.title}: ${h.days} · ${h.open}–${h.close}`).join("\n")}`,
    links: [toContact],
  },
  {
    keywords: ["waen", "about", "network"],
    text: "The Western Australian Education Network (WAEN) supports schools, educators and learners engaging with Western Australian curriculum pathways from Kindergarten to Year 12.",
    links: [{ label: "About WAEN", to: "/what-is-waen/" }],
  },
  {
    keywords: ["scsa", "authority", "standards"],
    text: "SCSA, the School Curriculum and Standards Authority, is the Western Australian government authority responsible for curriculum, assessment and standards from Kindergarten to Year 12.",
    links: [{ label: "Explore SCSA", to: "/what-is-scsa/" }],
  },
  {
    keywords: ["curriculum", "syllabus", "kindergarten", "learning areas", "k 10", "primary", "class", "classes", "nisab"],
    text: `The Western Australian curriculum runs from Kindergarten to Year 12. It has eight learning areas:\n${learningAreas.map((a) => `• ${a}`).join("\n")}`,
    links: [{ label: "WA Curriculum", to: "/curriculum/" }],
  },
  {
    keywords: ["wace", "year 11", "year 12", "senior secondary", "certificate"],
    text: "WACE (Western Australian Certificate of Education) is the official senior secondary qualification awarded by SCSA. It is delivered across Years 11 and 12 with specialised courses, school-based assessments and applicable external examinations.",
    links: [{ label: "WACE & AUSMAT", to: "/wace/" }],
  },
  {
    keywords: ["ausmat", "wam", "matriculation", "one year", "accelerated"],
    text: "AUSMAT (Australian Matriculation) is a one-year Year 12 pathway for eligible students. They take Western Australian Year 12 courses and assessments and may achieve WACE by meeting the requirements. For schools, AUSMAT may be considered as a future programme option, subject to approvals and launch arrangements.",
    links: [{ label: "WACE & AUSMAT", to: "/wace/" }],
  },
  {
    keywords: ["atar", "assessment", "exam", "exams", "examination", "marks", "ranking", "result", "imtihan"],
    text: "For Year 12 ATAR courses, assessment is 50% school-based assessment and 50% external examination by SCSA. WACE is the qualification; ATAR is the university admission ranking.",
    links: [{ label: "Assessment & ATAR", to: "/wace/" }],
  },
  {
    keywords: ["subject", "subjects", "medical", "engineering", "computer", "business", "mazameen", "pre medical", "pre engineering"],
    text: "There are four WACE pathways: Pre-Medical, Pre-Engineering, Computer Science and Business. The WACE page lists the compulsory, additional and optional subjects for each. Please verify SCSA, IBCC and university requirements before finalising subjects.",
    links: [{ label: "Subject pathways", to: "/wace/" }],
  },
  {
    keywords: ["ibcc", "equivalence", "equivalency", "ssc", "hssc", "fsc", "matric", "inter", "recognition", "recognised", "recognized", "pakistan"],
    text: "IBCC assesses eligible qualifications for equivalence with Pakistan's SSC and HSSC, subject to prescribed academic and documentation requirements. Year 10 may qualify for SSC (Science Group) equivalence, and WACE has an HSSC equivalence pathway.",
    links: [{ label: "IBCC pathways", to: "/pathways/" }],
  },
  {
    keywords: ["university", "universities", "abroad", "australia", "scholarship", "scholarships", "degree", "future study", "perth"],
    text: "WACE graduates may apply to universities in Australia, Pakistan and other countries, subject to each institution's entry requirements. Scholarships vary by university. Admission and scholarships are not guaranteed.",
    links: [
      { label: "Opportunities", to: "/opportunities/" },
      { label: "Future study", to: "/future-study/" },
    ],
  },
  {
    keywords: ["school", "schools", "affiliation", "affiliate", "eoi", "expression of interest", "register school", "partner", "franchise", "licence", "license"],
    text: "The school affiliation process has five steps:\n1. Initial consultation with WAEN\n2. Expression of Interest, prepared with WAEN's help\n3. SCSA evaluation and virtual facility assessment\n4. SCSA approval and licensing agreement\n5. Academic onboarding for leaders and teachers",
    links: [
      { label: "Expression of Interest", to: "/for-schools/eoi/" },
      { label: "For Schools", to: "/for-schools/" },
    ],
  },
  {
    keywords: ["support", "training", "teacher", "teachers", "professional learning", "lesson planning"],
    text: "WAEN supports schools with curriculum mapping and implementation planning, professional learning for educators, lesson and unit planning, assessment design and moderation guidance, and interactive teaching resources.",
    links: [{ label: "Curriculum support", to: "/curriculum-support/" }],
  },
  {
    keywords: ["english", "language", "cultural", "culture", "exchange", "partnership", "partnerships", "services"],
    text: "WAEN's services are Curriculum Support, Language Learning, Educational Partnerships and Cultural Exchange.",
    links: [
      { label: "Language learning", to: "/language-learning/" },
      { label: "Cultural exchange", to: "/cultural-exchange/" },
      { label: "Partnerships", to: "/educational-partnerships/" },
    ],
  },
  {
    keywords: ["ceo", "founder", "zahoor", "team", "leadership", "director", "head"],
    text: `WAEN leadership:\n${team.map((m) => `• ${m.name}, ${m.role}`).join("\n")}`,
    links: [
      { label: "CEO Message", to: "/ceo-message/" },
      { label: "Our team", to: "/our-team/" },
    ],
  },
  {
    keywords: ["fee", "fees", "cost", "price", "charges", "kharcha", "paise", "tuition"],
    text: "I could not find fees listed on this website. Please contact our team for current information.",
    links: [toContact],
  },
  {
    keywords: ["admission", "admissions", "enroll", "enrol", "enrolment", "enrollment", "dakhla", "dakhila"],
    text: `For admission questions, please contact our team and we will guide you.\n${phones}`,
    links: [toContact],
  },
  {
    keywords: ["thanks", "thank", "shukriya", "jazakallah"],
    text: "You are welcome! Ask me anything else.",
  },
];

export const suggestions = [
  "What is WACE?",
  "IBCC equivalence",
  "Can WACE students apply to medical universities in Pakistan?",
  "How can my school apply?",
  "Contact number",
];

const faqs = FAQS_CONTENT.categories.flatMap((c) => c.questions);
const skip = new Set("a an and are be can do does for from how i in is it me my of on or the their to what when which with you your students student".split(" "));
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const meaningful = (s: string) => clean(s).split(" ").filter((w) => w && !skip.has(w));

export function answer(question: string): Reply {
  const text = ` ${clean(question)} `;
  const words = text.trim().split(" ");
  let best: Reply | undefined;
  let bestScore = 0;

  for (const topic of topics) {
    let score = 0;
    for (const key of topic.keywords) {
      if (key.includes(" ")) score += text.includes(` ${key} `) ? 3 : 0;
      else if (words.includes(key)) score += 2;
    }
    // a greeting should not win over a real question in the same message
    if (topic === topics[0] && words.length > 3) score = 0;
    if (score > bestScore) [best, bestScore] = [topic, score];
  }

  const asked = meaningful(question);
  for (const faq of faqs) {
    const known = new Set(meaningful(faq.question));
    const overlap = asked.filter((w) => known.has(w)).length;
    const score = overlap * 1.5;
    if (overlap >= 2 && overlap / asked.length >= 0.5 && score > bestScore) {
      best = { text: faq.answer, links: [{ label: "All FAQs", to: "/opportunities/faqs/" }] };
      bestScore = score;
    }
  }

  return (
    best ?? {
      text: "I could not find that on this website. Try asking about WACE, AUSMAT, IBCC, the curriculum, schools or contact details, or speak with our team.",
      links: [toContact, { label: "FAQs", to: "/opportunities/faqs/" }],
    }
  );
}
