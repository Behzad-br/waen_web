// SCSA Curriculum and Standards Authority Content
export const SOURCE_TITLE = "SCHOOL CURRICULUM AND STANDARDS AUTHORITY (SCSA)";
export const SOURCE_TAGLINE = "THE AUTHORITY BEHIND WESTERN AUSTRALIAN EDUCATION";
export const SOURCE_CLOSING = "WESTERN AUSTRALIAN STANDARDS. INTERNATIONAL OPPORTUNITIES.";

export interface ScsaScene {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  body: string;
  tag: string;
  object: string;
  image: string;
  secondaryImage?: string;
  badge: string;
}

export const SCSA_SCENES: ScsaScene[] = [
  {
    id: "who-we-are",
    number: "01",
    eyebrow: "01 / 06 · STATUTORY AUTHORITY",
    title: "Who We Are",
    subtitle: "THE AUTHORITY BEHIND WESTERN AUSTRALIAN EDUCATION",
    body: "The School Curriculum and Standards Authority (SCSA) is a statutory authority of the Government of Western Australia, responsible for curriculum, assessment, standards and certification of student achievement from Kindergarten to Year 12.",
    tag: "Official SCSA Curriculum Codex",
    object: "book",
    image: "/assets/scsa-scene-1.png",
    secondaryImage: "/assets/ai-education-hero.png",
    badge: "Government of Western Australia Statutory Body",
  },
  {
    id: "government-authority",
    number: "02",
    eyebrow: "02 / 06 · PUBLIC FRAMEWORK",
    title: "Government Authority",
    subtitle: "LEGISLATIVE FOUNDATION & ACCOUNTABILITY",
    body: "Established under Western Australian legislation, SCSA provides a publicly accountable framework for curriculum standards, assessment and certification. It is a government authority, not a private curriculum provider.",
    tag: "Government Standards Pillar",
    object: "campus",
    image: "/assets/scsa-scene-2.png",
    secondaryImage: "/assets/scsa-official-crest.png",
    badge: "Legislative Standards & Public Accountability",
  },
  {
    id: "curriculum-assessment",
    number: "03",
    eyebrow: "03 / 06 · CURRICULUM OUTLINE",
    title: "Curriculum & Assessment",
    subtitle: "STANDARDS FROM KINDERGARTEN TO YEAR 12",
    body: "SCSA develops and maintains the Western Australian Curriculum and Assessment Outline, defines Achievement Standards and oversees senior secondary courses, assessment and certification, including the Western Australian Certificate of Education (WACE).",
    tag: "Western Australian Curriculum Outline",
    object: "curriculum",
    image: "/assets/scsa-scene-3.png",
    secondaryImage: "/assets/benefit-curriculum.jpg",
    badge: "Kindergarten to Year 12 Curriculum Standards",
  },
  {
    id: "international-presence",
    number: "04",
    eyebrow: "04 / 06 · GLOBAL OUTREACH",
    title: "International Presence",
    subtitle: "OVER THREE DECADES OF GLOBAL DELIVERY",
    body: "With more than three decades of international licensing experience, SCSA works with approved schools beyond Australia through curriculum guidance, professional learning and quality-assurance processes.",
    tag: "SCSA International School Network",
    object: "globe",
    image: "/assets/scsa-scene-4.png",
    secondaryImage: "/assets/clean_dotted_map.jpg",
    badge: "30+ Years Global Licensing & Delivery",
  },
  {
    id: "qualifications-pathways",
    number: "05",
    eyebrow: "05 / 06 · RECOGNISED CREDENTIALS",
    title: "Qualifications & Pathways",
    subtitle: "WACE CERTIFICATION & UNIVERSITY ADMISSION",
    body: "WACE supports pathways to universities, further education and training in Australia and internationally. Eligible ATAR course results contribute to a tertiary admission ranking used in university selection worldwide.",
    tag: "WACE Senior Secondary Certification",
    object: "pathways",
    image: "/assets/scsa-scene-5.png",
    secondaryImage: "/assets/career-graduates.png",
    badge: "WACE Credential & Worldwide Universities",
  },
  {
    id: "scsa-waen",
    number: "06",
    eyebrow: "06 / 06 · LOCAL IMPLEMENTATION",
    title: "SCSA & WAEN Pakistan",
    subtitle: "ACADEMIC COORDINATION & SCHOOL READINESS",
    body: "SCSA retains responsibility for its curriculum standards, licensing, professional learning within its remit and certification. WAEN Pakistan supports local school engagement, academic coordination and implementation readiness.",
    tag: "SCSA & WAEN Bilateral Partnership",
    object: "partnership",
    image: "/assets/scsa-scene-6.png",
    secondaryImage: "/assets/service-partnerships.webp",
    badge: "SCSA Standards & WAEN Pakistan Coordination",
  },
];

