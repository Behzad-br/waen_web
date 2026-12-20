/*
 * WA Curriculum content (model for views/pages/curriculum).
 * Every word here comes from the four curriculum documents:
 *   CURRICULUM OVERVIEW, EDUCATION PATHWAYS, LEARNING AREAS, ASSESSMENT & GRADING.
 * In stage paragraphs, **text** is shown in bold.
 */

export type Tab = "overview" | "pathways" | "areas" | "assessment";

export const PATHS: Record<Tab, string> = {
  overview: "/curriculum/",
  pathways: "/curriculum/education-pathways/",
  areas: "/curriculum/learning-areas/",
  assessment: "/curriculum/assessment-grading/",
};

export const META: Record<Tab, { title: string; description: string }> = {
  overview: {
    title: "Western Australian Curriculum · WAEN",
    description:
      "The Western Australian Curriculum is a government-established education framework developed for schools in Western Australia and delivered internationally through authorized programs.",
  },
  pathways: {
    title: "Education Pathways · WAEN",
    description:
      "Western Australian education offers a structured progression from Kindergarten through senior secondary schooling, with clearly defined learning expectations at each stage.",
  },
  areas: {
    title: "Learning Areas · WAEN",
    description:
      "The Western Australian Curriculum provides a broad education through eight learning areas, enabling students to develop knowledge, practical skills and capabilities across different disciplines.",
  },
  assessment: {
    title: "Assessment & Grading · WAEN",
    description:
      "The Western Australian Curriculum promotes a balanced approach to assessment, focusing on students' understanding, skills and academic progress rather than relying on a single examination.",
  },
};

export const areas = [
  { name: "English", text: "Communication, reading, writing and language skills.", icon: "M4 5h7v15H4zM13 5h7v15h-7zM6.5 9h2M15.5 9h2M6.5 12h2M15.5 12h2" },
  { name: "Mathematics", text: "Numeracy, logical reasoning and problem-solving.", icon: "M5 7h6M8 4v6M14 7h6M5 15l6 6M11 15l-6 6M14 16h6M14 20h6" },
  { name: "Science", text: "Scientific inquiry, investigation and understanding the natural world.", icon: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" },
  { name: "Humanities and Social Sciences", text: "History, geography, civics, citizenship and economics.", icon: "M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-7 9 7z" },
  { name: "Technologies", text: "Digital literacy, design thinking and technological solutions.", icon: "M4 5h16v11H4zM2 20h20M9 9l-2 2 2 2M15 9l2 2-2 2" },
  { name: "The Arts", text: "Creativity, expression and artistic understanding.", icon: "M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5S14 16 16 16h2c2 0 3-1.5 3-4 0-5-4-9-9-9zM7.5 12h.01M10 8h.01M15 8h.01" },
  { name: "Health and Physical Education", text: "Physical wellbeing, healthy living and personal development.", icon: "M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 20 12 20zM6 12h3l2-3 2 6 2-3h3" },
  { name: "Languages", text: "Language proficiency and intercultural understanding.", icon: "M3 4h12v9H8l-5 4zM17 9h4v11l-4-3h-7v-1" },
];

export const extraAreas = [
  { name: "Islamic Studies", icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 4l.8 1.7 1.7.8-1.7.8L17 9l-.8-1.7-1.7-.8 1.7-.8z" },
  { name: "Pakistan Studies", icon: "M5 21V4M5 4h12l-2.5 4.5L17 13H5" },
];

export const stages = [
  {
    id: "k8",
    label: "Kindergarten–Year 8",
    short: "Building Foundations",
    summary: "Developing literacy, numeracy, creativity, subject knowledge and essential learning capabilities.",
    tag: "Kindergarten–Year 8",
    dark: "Building Strong",
    purple: "Foundations.",
    body: [
      "The early and middle years focus on developing literacy, numeracy, subject knowledge, creativity and critical thinking across a broad curriculum.",
      "Students progressively develop the skills to investigate, communicate, collaborate and apply their learning in different contexts.",
    ],
    focus: ["Foundational Learning", "Broad Knowledge", "Essential Capabilities"],
  },
  {
    id: "y910",
    label: "Years 9–10",
    short: "Exploring & Preparing",
    summary: "Strengthening academic understanding, practical skills and readiness for senior secondary education.",
    tag: "Years 9–10",
    dark: "Exploring Interests.",
    purple: "Preparing for the Future.",
    body: [
      "Students deepen their understanding across learning areas while developing greater independence, analytical thinking and academic confidence.",
      "For Pakistani students, successful completion of the prescribed requirements may support eligibility for **Secondary School Certificate (SSC) equivalence** through IBCC.",
    ],
    focus: ["Academic Development", "Subject Exploration", "SSC Equivalence Pathway"],
  },
  {
    id: "wace",
    label: "Years 11–12",
    short: "WACE",
    summary: "Senior secondary courses leading towards the Western Australian Certificate of Education and future study pathways.",
    tag: "Years 11–12 — WACE",
    dark: "A Recognised Qualification.",
    purple: "Multiple Future Pathways.",
    body: [
      "The Western Australian Certificate of Education (WACE) is the senior secondary qualification awarded to students who successfully meet the prescribed requirements.",
      "Students select courses aligned with their interests and future goals, with pathways towards university, vocational education and employment.",
      "Eligible students may also pursue **Higher Secondary School Certificate (HSSC) equivalence** in Pakistan, subject to IBCC requirements.",
    ],
    focus: ["Senior Secondary Qualification", "University Preparation", "HSSC Equivalence Pathway"],
  },
  {
    id: "ausmat",
    label: "AUSMAT",
    short: "One-Year Year 12 Pathway",
    summary: "An accelerated senior secondary programme for eligible students, with WACE certification subject to applicable requirements.",
    tag: "AUSMAT — Year 12",
    dark: "An Accelerated Pathway",
    purple: "to Higher Education.",
    body: [
      "The Australian Matriculation (AUSMAT) programme offers eligible students a one-year senior secondary pathway based on Western Australian Year 12 courses.",
      "Students undertake an intensive programme of study that may lead to WACE certification, subject to satisfying the applicable requirements.",
      "AUSMAT provides an alternative route towards university admission in Australia and internationally.",
    ],
    focus: ["One-Year Programme", "WACE Pathway", "University Preparation"],
  },
];

export const subjects = [
  { name: "Science", text: "Investigating environmental issues." },
  { name: "Mathematics", text: "Analyzing data and measuring impact." },
  { name: "Humanities", text: "Understanding communities and environmental responsibility." },
  { name: "Technologies", text: "Designing practical solutions." },
  { name: "English", text: "Researching, presenting and communicating findings." },
];

export const capabilities = [
  "Literacy",
  "Numeracy",
  "Information and Communication Technology (ICT) Capability",
  "Critical and Creative Thinking",
  "Personal and Social Capability",
  "Ethical Understanding",
  "Intercultural Understanding",
];

export const cycleSteps = ["Assess", "Feedback", "Improve", "Progress"];


export const benefits = [
  "Reduces dependence on final examinations.",
  "Identifies learning difficulties early.",
  "Encourages consistent academic progress.",
  "Builds student confidence and understanding.",
];

export const grades = [
  { grade: "A", achievement: "Excellent", level: 100 },
  { grade: "B", achievement: "High", level: 80 },
  { grade: "C", achievement: "Satisfactory", level: 60 },
  { grade: "D", achievement: "Limited", level: 40 },
  { grade: "E", achievement: "Very Low", level: 20 },
];

export const cube = ["English", "Mathematics", "Science", "Technologies", "The Arts", "Languages"];
