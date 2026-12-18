import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  Award,
  BadgeCheck,
  Check,
  FileX,
  Landmark,
  MessageSquareText,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import OpportunityVisual from "../opportunities/OpportunityVisuals";
import "../opportunities/OpportunitiesScrollPage.css";
import "./CurriculumScrollPage.css";
import StageArt from "./StageArt";

/*
 * WA Curriculum: four tabs, one per document
 *   /curriculum/                     CURRICULUM OVERVIEW
 *   /curriculum/education-pathways/  EDUCATION PATHWAYS
 *   /curriculum/learning-areas/      LEARNING AREAS
 *   /curriculum/assessment-grading/  ASSESSMENT & GRADING
 * Every word on these tabs comes from those documents.
 */

type Tab = "overview" | "pathways" | "areas" | "assessment";

const PATHS: Record<Tab, string> = {
  overview: "/curriculum/",
  pathways: "/curriculum/education-pathways/",
  areas: "/curriculum/learning-areas/",
  assessment: "/curriculum/assessment-grading/",
};

const META: Record<Tab, { title: string; description: string }> = {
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

/* ───────────── shared data ───────────── */

const areas = [
  { name: "English", text: "Communication, reading, writing and language skills.", icon: "M4 5h7v15H4zM13 5h7v15h-7zM6.5 9h2M15.5 9h2M6.5 12h2M15.5 12h2" },
  { name: "Mathematics", text: "Numeracy, logical reasoning and problem-solving.", icon: "M5 7h6M8 4v6M14 7h6M5 15l6 6M11 15l-6 6M14 16h6M14 20h6" },
  { name: "Science", text: "Scientific inquiry, investigation and understanding the natural world.", icon: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" },
  { name: "Humanities and Social Sciences", text: "History, geography, civics, citizenship and economics.", icon: "M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-7 9 7z" },
  { name: "Technologies", text: "Digital literacy, design thinking and technological solutions.", icon: "M4 5h16v11H4zM2 20h20M9 9l-2 2 2 2M15 9l2 2-2 2" },
  { name: "The Arts", text: "Creativity, expression and artistic understanding.", icon: "M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5S14 16 16 16h2c2 0 3-1.5 3-4 0-5-4-9-9-9zM7.5 12h.01M10 8h.01M15 8h.01" },
  { name: "Health and Physical Education", text: "Physical wellbeing, healthy living and personal development.", icon: "M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 20 12 20zM6 12h3l2-3 2 6 2-3h3" },
  { name: "Languages", text: "Language proficiency and intercultural understanding.", icon: "M3 4h12v9H8l-5 4zM17 9h4v11l-4-3h-7v-1" },
];

const extraAreas = [
  { name: "Islamic Studies", icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 4l.8 1.7 1.7.8-1.7.8L17 9l-.8-1.7-1.7-.8 1.7-.8z" },
  { name: "Pakistan Studies", icon: "M5 21V4M5 4h12l-2.5 4.5L17 13H5" },
];

const icon = (name: string) => [...areas, ...extraAreas].find((a) => a.name === name)!.icon;

const stages = [
  {
    id: "k8",
    label: "Kindergarten–Year 8",
    short: "Building Foundations",
    summary: "Developing literacy, numeracy, creativity, subject knowledge and essential learning capabilities.",
    tag: "Kindergarten–Year 8",
    dark: "Building Strong",
    purple: "Foundations.",
    body: [
      <>The early and middle years focus on developing literacy, numeracy, subject knowledge, creativity and critical thinking across a broad curriculum.</>,
      <>Students progressively develop the skills to investigate, communicate, collaborate and apply their learning in different contexts.</>,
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
      <>Students deepen their understanding across learning areas while developing greater independence, analytical thinking and academic confidence.</>,
      <>For Pakistani students, successful completion of the prescribed requirements may support eligibility for <strong>Secondary School Certificate (SSC) equivalence</strong> through IBCC.</>,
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
      <>The Western Australian Certificate of Education (WACE) is the senior secondary qualification awarded to students who successfully meet the prescribed requirements.</>,
      <>Students select courses aligned with their interests and future goals, with pathways towards university, vocational education and employment.</>,
      <>Eligible students may also pursue <strong>Higher Secondary School Certificate (HSSC) equivalence</strong> in Pakistan, subject to IBCC requirements.</>,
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
      <>The Australian Matriculation (AUSMAT) programme offers eligible students a one-year senior secondary pathway based on Western Australian Year 12 courses.</>,
      <>Students undertake an intensive programme of study that may lead to WACE certification, subject to satisfying the applicable requirements.</>,
      <>AUSMAT provides an alternative route towards university admission in Australia and internationally.</>,
    ],
    focus: ["One-Year Programme", "WACE Pathway", "University Preparation"],
  },
];

const subjects = [
  { name: "Science", text: "Investigating environmental issues." },
  { name: "Mathematics", text: "Analyzing data and measuring impact." },
  { name: "Humanities", text: "Understanding communities and environmental responsibility." },
  { name: "Technologies", text: "Designing practical solutions." },
  { name: "English", text: "Researching, presenting and communicating findings." },
];

const capabilities = [
  "Literacy",
  "Numeracy",
  "Information and Communication Technology (ICT) Capability",
  "Critical and Creative Thinking",
  "Personal and Social Capability",
  "Ethical Understanding",
  "Intercultural Understanding",
];

const cycle = [
  { word: "Assess", Icon: Search },
  { word: "Feedback", Icon: MessageSquareText },
  { word: "Improve", Icon: TrendingUp },
  { word: "Progress", Icon: Award },
];

const benefits = [
  "Reduces dependence on final examinations.",
  "Identifies learning difficulties early.",
  "Encourages consistent academic progress.",
  "Builds student confidence and understanding.",
];

const grades = [
  { grade: "A", achievement: "Excellent", level: 100 },
  { grade: "B", achievement: "High", level: 80 },
  { grade: "C", achievement: "Satisfactory", level: 60 },
  { grade: "D", achievement: "Limited", level: 40 },
  { grade: "E", achievement: "Very Low", level: 20 },
];

const cube = ["English", "Mathematics", "Science", "Technologies", "The Arts", "Languages"];

/* ───────────── small building blocks ───────────── */

function Title({ as: Tag = "h2", dark, purple, className = "opx-title--chapter" }: { as?: "h1" | "h2" | "h3"; dark: string; purple: string; className?: string }) {
  const words = (text: string, tone: "dark" | "purple") =>
    text.split(" ").map((word, i) => (
      <Fragment key={tone + i}>
        <span className="opx-w">
          <span className={`opx-wi opx-wi--${tone}`}>{word}</span>
        </span>{" "}
      </Fragment>
    ));
  return (
    <Tag className={`opx-title ${className}`} data-words>
      {words(dark, "dark")}
      <br />
      {words(purple, "purple")}
    </Tag>
  );
}

function Eyebrow({ num, text }: { num: string; text: string }) {
  return (
    <p className="opx-eyebrow cu-eyebrow" data-reveal>
      <span className="opx-eyebrow-num">{num}</span>
      {text}
    </p>
  );
}

function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`cu-block ${className}`} data-reveal>
      {children}
    </div>
  );
}

function AreaIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon(name)} />
    </svg>
  );
}

function Hero({ id, pill, kicker, children, visual, sub }: { id: string; pill: string; kicker?: string; children: ReactNode; visual: ReactNode; sub?: ReactNode }) {
  return (
    <header className="opx-hero cu-hero" id={id}>
      <div className="opx-wrap opx-hero-inner">
        <div className="opx-hero-copy">
          <p className="opx-pill" data-reveal>{pill}</p>
          {kicker && <p className="cu-kicker" data-reveal>{kicker}</p>}
          {children}
          {sub}
        </div>
        {visual}
      </div>
    </header>
  );
}

const jump = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ═════════════════ 1 · CURRICULUM OVERVIEW ═════════════════ */

function OverviewTab() {
  return (
    <>
      <Hero
        id="overview"
        pill="Curriculum Overview"
        kicker="Western Australian Curriculum"
        visual={
          <div className="cu-stage" aria-hidden="true">
            <span className="cu-ring" />
            <div className="cu-cube-tilt">
              <div className="cu-cube-turn">
                <div className="cu-cube">
                  {cube.map((face, i) => (
                    <div className={`cu-face cu-face--${i + 1}`} key={face}>
                      <AreaIcon name={face} />
                      {face}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <span className="cu-shadow" />
          </div>
        }
      >
        <Title as="h1" className="opx-title--hero" dark="Western Australian Standards." purple="Global Opportunities." />
        <Block>
          <p className="opx-hero-intro">
            The Western Australian Curriculum is a government-established education framework developed for schools in
            Western Australia and delivered internationally through authorized programs.
          </p>
          <p className="opx-hero-intro">
            It provides a structured learning journey from Kindergarten to senior secondary education, developing
            knowledge, practical skills, critical thinking and readiness for future opportunities.
          </p>
        </Block>
      </Hero>

      <section className="cu-section" id="framework">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="01" text="A Government-Established Education Framework" />
            <Title dark="Defined Standards." purple="Trusted Education." />
          </div>
          <div className="cu-chain" data-row>
            <article className="cu-link-card" data-3d="left">
              <i aria-hidden="true"><Landmark /></i>
              <p>The Western Australian Curriculum operates within the education framework of the Government of Western Australia.</p>
            </article>
            <article className="cu-link-card" data-3d="up">
              <i aria-hidden="true"><ShieldCheck /></i>
              <p>
                The <strong>School Curriculum and Standards Authority (SCSA)</strong> is an independent statutory authority
                responsible for curriculum, assessment, achievement standards and senior secondary certification.
              </p>
            </article>
            <article className="cu-link-card" data-3d="right">
              <i aria-hidden="true"><BadgeCheck /></i>
              <p>This ensures clearly defined learning expectations and consistent standards of student achievement.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="connected-pathway">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="02" text="A Connected Education Pathway" />
            <Title dark="One Education Framework." purple="Multiple Pathways." />
          </div>
          <ol className="cu-quick">
            {stages.map((s, i) => (
              <li key={s.id} data-3d="up">
                <Link to={`${PATHS.pathways}#${s.id}`}>
                  <b>0{i + 1}</b>
                  <strong>{s.label}</strong>
                  <em>{s.short}</em>
                  <span>{s.summary}</span>
                  <i aria-hidden="true">→</i>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cu-section" id="what-students-learn">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="03" text="What Do Students Learn?" />
            <Title dark="Broad Learning." purple="Greater Possibilities." />
            <Block>
              <p className="cu-lead">
                The Western Australian Curriculum encompasses 8 learning areas with addition of two areas for Pakistani
                students:
              </p>
            </Block>
          </div>
          <ul className="cu-learn">
            {[...areas, ...extraAreas].map((a, i) => (
              <li className={i >= areas.length ? "is-extra" : ""} data-3d="flip" key={a.name}>
                <Link to={PATHS.areas}>
                  <i><AreaIcon name={a.name} /></i>
                  <span>{a.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Block className="cu-note">
            <p className="cu-lead">
              Students also develop general capabilities, including critical thinking, communication, problem-solving and
              collaboration.
            </p>
            <p className="cu-lead">
              This broad foundation supports informed subject choices and greater specialization in senior secondary
              education.
            </p>
          </Block>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="global-reach">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="04" text="Global Reach. Greater Opportunities." />
            <Title dark="An International Education" purple="with Pathways Beyond School." />
          </div>
          <div className="cu-global">
            <div className="cu-globe" data-reveal><OpportunityVisual id="globe" plain /></div>
            <div className="cu-global-copy">
              <article data-3d="right">
                <p>
                  Western Australian education programs have an established international presence, connecting students
                  across multiple countries through a common framework of curriculum and achievement standards.
                </p>
              </article>
              <article data-3d="right">
                <p>
                  The <strong>Western Australian Certificate of Education (WACE)</strong> supports applications to
                  universities in Australia and internationally, subject to admission requirements.
                </p>
              </article>
              <article className="cu-award" data-3d="up">
                <strong><small>up to</small> AUD <span data-amount>50,000</span></strong>
                <p>
                  Eligible WACE graduates may also access university scholarship opportunities, including awards of{" "}
                  <b>up to AUD 50,000</b> at participating institutions, subject to scholarship-specific criteria and
                  availability.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ═════════════════ 2 · EDUCATION PATHWAYS ═════════════════ */

function PathwaysTab() {
  return (
    <>
      <Hero
        id="education-pathways"
        pill="Education Pathways"
        visual={
          <ol className="cu-ladder">
            {stages.map((s, i) => (
              <li key={s.id} style={{ "--i": i } as CSSProperties} data-reveal>
                <button type="button" onClick={() => jump(s.id)}>
                  <b>0{i + 1}</b>
                  <span>{s.tag}</span>
                </button>
              </li>
            ))}
          </ol>
        }
      >
        <Title as="h1" className="opx-title--hero" dark="One Education Framework." purple="Multiple Pathways." />
        <Block>
          <p className="opx-hero-intro">
            Western Australian education offers a structured progression from Kindergarten through senior secondary
            schooling, with clearly defined learning expectations at each stage.
          </p>
          <p className="opx-hero-intro">
            Students build essential knowledge and capabilities before progressing towards recognised qualifications,
            higher education and future career opportunities.
          </p>
        </Block>
      </Hero>

      <section className="cu-section cu-section--tint" id="stages">
        <div className="opx-wrap">
          <div className="cu-stages">
            <span className="cu-line" aria-hidden="true"><span className="cu-line-fill" /></span>
            {stages.map((s, i) => (
              <article className="cu-row" id={s.id} key={s.id}>
                <div className="cu-card" data-3d={i % 2 ? "right" : "left"}>
                  <p className="cu-tag">0{i + 1} | {s.tag}</p>
                  <Title as="h2" className="cu-card-title" dark={s.dark} purple={s.purple} />
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                  <small>Key Focus:</small>
                  <ul>
                    {s.focus.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <span className="cu-node" aria-hidden="true">0{i + 1}</span>
                <div className="cu-art" data-3d={i % 2 ? "left" : "right"}>
                  <StageArt id={s.id} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ═════════════════ 3 · LEARNING AREAS ═════════════════ */

// different example combinations, to show that there is more than one way to choose
const picks = [[0, 1, 2, 4], [0, 3, 5, 7], [0, 1, 4, 6], [0, 2, 3, 6]];

function BreadthSteps() {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTurn((t) => (t + 1) % picks.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  const tiles = (choosing: boolean) => (
    <ul className="cu-tiles" aria-hidden="true">
      {areas.map((a, i) => (
        <li className={choosing && picks[turn].includes(i) ? "is-picked" : ""} style={{ animationDelay: `${i * 0.3}s` }} key={a.name}>
          <AreaIcon name={a.name} />
          <span>{a.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="cu-steps" data-row>
      <article className="cu-explore" data-3d="left">
        {tiles(false)}
        <p>Broad learning across the compulsory years gives students opportunities to discover their strengths, interests and abilities.</p>
      </article>
      <span className="cu-next" aria-hidden="true">→</span>
      <article className="cu-choose" data-3d="right">
        {tiles(true)}
        <p>As students progress towards Years 11 and 12, they can select senior secondary courses aligned with their academic interests and future education pathways.</p>
      </article>
    </div>
  );
}

function AreasTab() {
  return (
    <>
      <Hero
        id="learning-areas"
        pill="Learning Areas"
        visual={
          <div className="cu-orbit" aria-hidden="true">
            <span className="cu-orbit-track" />
            <div className="cu-orbit-spin">
              {areas.map((a, i) => (
                <span className="cu-orbit-item" style={{ "--a": `${i * 45}deg` } as CSSProperties} key={a.name}>
                  <i><AreaIcon name={a.name} /></i>
                </span>
              ))}
            </div>
            <img className="cu-orbit-core" src="/assets/waen-crest.png" alt="" />
          </div>
        }
      >
        <Title as="h1" className="opx-title--hero" dark="Broad Learning. Connected Knowledge." purple="Real-World Application." />
        <Block>
          <p className="opx-hero-intro">
            The Western Australian Curriculum provides a broad education through eight learning areas, enabling students to
            develop knowledge, practical skills and capabilities across different disciplines.
          </p>
          <p className="opx-hero-intro">
            Rather than focusing solely on individual subjects, the curriculum encourages students to make connections
            between learning areas, apply their understanding and develop a wider perspective of the world.
          </p>
        </Block>
      </Hero>

      <section className="cu-section" id="eight-learning-areas">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="01" text="Eight Learning Areas" />
            <Title dark="A Balanced Foundation" purple="for Every Learner." />
            <Block>
              <p className="cu-lead">The Western Australian Curriculum encompasses eight core learning areas:</p>
            </Block>
          </div>
          <div className="cu-areas">
            {areas.map((a, i) => (
              <article className="cu-area" data-3d="flip" key={a.name}>
                <div className="cu-area-top">
                  <i><AreaIcon name={a.name} /></i>
                  <b>0{i + 1}</b>
                </div>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>

          <div className="cu-extra" data-3d="up">
            <div>
              <h3>Additional Subjects for Pakistani Students</h3>
              <p>
                Islamic Studies and Pakistan Studies may be incorporated to address applicable national education
                requirements, alongside relevant language requirements.
              </p>
            </div>
            <ul aria-hidden="true">
              {extraAreas.map((a) => (
                <li key={a.name}>
                  <i><AreaIcon name={a.name} /></i>
                  {a.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="integrated-learning">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="02" text="Integrated Learning" />
            <Title dark="Connecting Subjects." purple="Deepening Understanding." />
            <Block>
              <p className="cu-lead">Learning does not always happen within the boundaries of a single subject.</p>
              <p className="cu-lead">
                The Western Australian Curriculum provides opportunities for teachers to connect knowledge and skills across
                learning areas through inquiry, projects and real-world challenges.
              </p>
              <p className="cu-lead">For example, a project on environmental sustainability may integrate:</p>
            </Block>
          </div>

          <div className="cu-project">
            <div className="cu-core" data-reveal aria-hidden="true">
              <span>
                <svg viewBox="0 0 24 24"><path d="M5 19C5 9 11 4 20 4c0 10-5 16-15 15zM5 19c3-6 6-8 10-10" /></svg>
              </span>
            </div>
            {subjects.map((s, i) => (
              <article className={`cu-subject cu-subject--${i + 1}`} data-3d={["left", "right", "left", "right", "up"][i]} key={s.name}>
                <h3>{s.name}:</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <Block className="cu-note">
            <p className="cu-lead">
              This approach runs from <strong>K to Y6</strong> and helps students understand how different disciplines work
              together while maintaining the learning expectations of each subject.
            </p>
          </Block>
        </div>
      </section>

      <section className="cu-section" id="capabilities">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="03" text="Capabilities Beyond Subject Knowledge" />
            <Title dark="Developing Skills" purple="for Learning and Life." />
            <Block>
              <p className="cu-lead">Alongside subject knowledge, students develop seven general capabilities:</p>
            </Block>
          </div>
          <div className="cu-caps">
            {capabilities.map((c, i) => (
              <div className="cu-cap" data-3d="flip" key={c}>
                <b>{i + 1}</b>
                <span>{c}</span>
              </div>
            ))}
          </div>
          <Block className="cu-note">
            <p className="cu-lead">
              These capabilities support students in analyzing information, communicating effectively, working
              collaboratively and responding to unfamiliar challenges.
            </p>
          </Block>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="breadth">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="04" text="Breadth Before Specialisation" />
            <Title dark="Explore Widely." purple="Choose Confidently." />
          </div>
          <BreadthSteps />
          <Block className="cu-note">
            <p className="cu-lead">This progression combines a broad educational foundation with opportunities for greater specialization.</p>
          </Block>
        </div>
      </section>

      <section className="cu-section">
        <div className="opx-wrap">
          <div className="cu-cta opx-center">
            <img src="/assets/waen-crest.png" alt="WAEN logo" data-reveal />
            <Title dark="Different Subjects. Connected Learning." purple="Greater Possibilities." />
            <Block>
              <p className="cu-lead">
                An education that encourages students not only to acquire knowledge, but to connect, apply and build upon it.
              </p>
            </Block>
            <div className="opx-cta-links cu-cta-links" data-reveal>
              <Link to={PATHS.pathways} className="opx-btn cu-btn">
                Explore Education Pathways <span aria-hidden="true">→</span>
              </Link>
              <Link to={PATHS.assessment} className="opx-btn opx-btn--soft">
                Discover Teaching &amp; Assessment <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ═════════════════ 4 · ASSESSMENT & GRADING ═════════════════ */

function AssessmentTab() {
  return (
    <>
      <Hero
        id="assessment-grading"
        pill="Assessment & Grading"
        visual={
          <div className="cu-gradeviz" aria-hidden="true">
            {grades.map((g, i) => (
              <div className={`cu-gradeviz-row${g.grade === "C" ? " is-standard" : ""}`} key={g.grade}>
                <b>{g.grade}</b>
                <span><i style={{ width: `${g.level}%`, animationDelay: `${i * 0.18}s` }} /></span>
              </div>
            ))}
          </div>
        }
      >
        <Title as="h1" className="opx-title--hero" dark="Learning Beyond" purple="Examinations" />
        <p className="cu-kicker cu-kicker--sub" data-reveal>Continuous Assessment. Meaningful Feedback. Measurable Progress.</p>
        <Block>
          <p className="opx-hero-intro">
            The Western Australian Curriculum promotes a balanced approach to assessment, focusing on students'
            understanding, skills and academic progress rather than relying on a single examination.
          </p>
        </Block>
      </Hero>

      <section className="cu-section" id="no-compulsory-examination">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="1." text="No Compulsory End-of-Year Examination" />
            <Title dark="Learning Should Not Be" purple="Judged by One Exam." />
          </div>
          <div className="cu-split" data-row>
            <div className="cu-exam" data-3d="left" aria-hidden="true">
              <span className="cu-exam-ring" />
              <FileX />
            </div>
            <div className="cu-block cu-split-copy" data-3d="right">
              <p className="cu-lead">
                From Pre-primary to Year 10, SCSA does not prescribe a compulsory end-of-year examination. Schools assess
                student achievement through classroom activities, assignments, projects, practical tasks and other
                assessments throughout the year.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="continuous-assessment">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="2." text="Continuous Assessment" />
            <h2 className="cu-cycle" aria-label="Assess → Feedback → Improve → Progress">
              {cycle.map(({ word, Icon }, i) => (
                <Fragment key={word}>
                  {i > 0 && <span className="cu-cycle-arrow" aria-hidden="true">→</span>}
                  <span className="cu-cycle-step" data-3d="flip" aria-hidden="true">
                    <i><Icon /></i>
                    {word}
                  </span>
                </Fragment>
              ))}
            </h2>
            <Block>
              <p className="cu-lead">
                Assessment is integrated into everyday learning, enabling teachers to identify learning gaps, provide timely
                feedback and support continuous improvement.
              </p>
            </Block>
          </div>
          <div className="cu-benefits">
            <h3 data-reveal>The Benefits:</h3>
            <ul>
              {benefits.map((b) => (
                <li data-3d="up" key={b}>
                  <i aria-hidden="true"><Check /></i>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cu-section" id="no-f-grade">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="3." text="No F Grade" />
            <Title dark="Clear Standards." purple="A Focus on Improvement." />
            <Block>
              <p className="cu-lead">
                The Western Australian Curriculum uses an <strong>A–E grading system</strong>, with no F grade.
              </p>
            </Block>
          </div>
          <table className="cu-grades" data-3d="up">
            <thead>
              <tr>
                <th scope="col">Grade</th>
                <th scope="col">Achievement</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g) => (
                <tr className={g.grade === "C" ? "is-standard" : ""} key={g.grade}>
                  <th scope="row"><b>{g.grade}</b></th>
                  <td>
                    <span>{g.achievement}</span>
                    <i aria-hidden="true"><em style={{ width: `${g.level}%` }} /></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Block className="cu-note">
            <p className="cu-lead">
              <strong>C represents the satisfactory year-level standard.</strong> Grades D and E indicate achievement below
              that standard and the need for further improvement.
            </p>
          </Block>
        </div>
      </section>

      <section className="cu-section cu-section--tint">
        <div className="opx-wrap">
          <div className="cu-cta opx-center">
            <img src="/assets/waen-crest.png" alt="WAEN logo" data-reveal />
            <Title dark="From Examination Pressure" purple="to Classroom Confidence" />
            <Block>
              <p className="cu-lead">
                The Western Australian Curriculum encourages meaningful learning, constructive feedback and steady academic
                development.
              </p>
            </Block>
            <p className="cu-closing" data-reveal><strong>Because education is about progress, not just grades.</strong></p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────────── page shell ───────────── */

function CurriculumTab({ tab }: { tab: Tab }) {
  const scope = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

  // links such as /curriculum/education-pathways/#wace land on their section
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = window.setTimeout(() => jump(hash.slice(1)), 350);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        gsap.set(reveals, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(reveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09, ease: "waen-flow", overwrite: true }),
        });
        gsap.utils.toArray<HTMLElement>("[data-words]", root).forEach((el) => {
          gsap.from(el.querySelectorAll(".opx-w"), {
            y: 55,
            autoAlpha: 0,
            rotateX: -70,
            duration: 0.9,
            stagger: 0.07,
            ease: "back.out(1.5)",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
        // cards swing into place in 3D, tied to the scroll position
        const from: Record<string, gsap.TweenVars> = {
          up: { rotationX: 42, y: 90 },
          left: { rotationY: 38, x: -60 },
          right: { rotationY: -38, x: 60 },
          flip: { rotationY: -85, y: 30 },
        };
        gsap.utils.toArray<HTMLElement>("[data-3d]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { transformPerspective: 1100, autoAlpha: 0.1, ...from[el.dataset["3d"] || "up"] },
            { rotationX: 0, rotationY: 0, x: 0, y: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el.parentElement!.dataset.row !== undefined ? el.parentElement! : el, start: "top 98%", end: "top 62%", scrub: 0.6 } },
          );
        });

        if (root.querySelector(".cu-stages")) {
          gsap.fromTo(".cu-line-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".cu-stages", start: "top 70%", end: "bottom 70%", scrub: true } });
        }
        if (root.querySelector(".cu-cube-turn")) {
          // the cube turns as the hero scrolls away
          gsap.to(".cu-cube-turn", { rotationY: 220, rotationX: 25, ease: "none", scrollTrigger: { trigger: ".cu-hero", start: "top top", end: "bottom top", scrub: 0.8 } });
        }
        const amount = root.querySelector<HTMLElement>("[data-amount]");
        if (amount) {
          const state = { v: 0 };
          gsap.to(state, {
            v: 50000,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: amount, start: "top 90%", once: true },
            onUpdate: () => (amount.textContent = Math.round(state.v).toLocaleString("en-US")),
          });
        }
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  return (
    <div className={`opx-root cu-root cu-root--${tab}`} id="main-content" ref={scope}>
      <Metadata title={META[tab].title} description={META[tab].description} canonical={`https://waen.com.au${PATHS[tab]}`} />
      {tab === "overview" && <OverviewTab />}
      {tab === "pathways" && <PathwaysTab />}
      {tab === "areas" && <AreasTab />}
      {tab === "assessment" && <AssessmentTab />}
    </div>
  );
}

const tabFromPath = (path: string): Tab =>
  path.includes("education-pathways")
    ? "pathways"
    : path.includes("learning-areas")
      ? "areas"
      : path.includes("assessment-grading")
        ? "assessment"
        : "overview";

export default function CurriculumScrollPage() {
  const { pathname, hash } = useLocation();
  const tab = tabFromPath(pathname);

  // older links pointed at sections of the single long page
  if (tab === "overview" && hash) {
    const id = hash.slice(1);
    if (id === "learning-areas") return <Navigate to={PATHS.areas} replace />;
    if (id === "pathways") return <Navigate to={PATHS.pathways} replace />;
    if (stages.some((s) => s.id === id)) return <Navigate to={`${PATHS.pathways}${hash}`} replace />;
  }

  // a new key per tab so each tab sets up its own scroll animations
  return <CurriculumTab key={tab} tab={tab} />;
}
