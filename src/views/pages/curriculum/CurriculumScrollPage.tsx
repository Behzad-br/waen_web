import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import OpportunityVisual from "../opportunities/OpportunityVisuals";
import "../opportunities/OpportunitiesScrollPage.css";
import "./CurriculumScrollPage.css";
import StageArt from "./StageArt";

const framework = [
  { num: "01", title: "Government of Western Australia", text: "Education framework" },
  { num: "02", title: "School Curriculum and Standards Authority", text: "Independent statutory authority (SCSA)" },
  { num: "03", title: "Student Achievement", text: "Clear expectations and consistent standards" },
];

const stages = [
  {
    id: "k8",
    label: "Kindergarten–Year 8",
    short: "Building Foundations",
    dark: "Building Strong",
    purple: "Foundations.",
    summary: "Developing literacy, numeracy, creativity, subject knowledge and essential learning capabilities.",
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
    dark: "Exploring Interests.",
    purple: "Preparing for the Future.",
    summary: "Strengthening academic understanding, practical skills and readiness for senior secondary education.",
    body: [
      "Students deepen their understanding across learning areas while developing greater independence, analytical thinking and academic confidence.",
      "For Pakistani students, successful completion of the prescribed requirements may support eligibility for Secondary School Certificate (SSC) equivalence through IBCC.",
    ],
    focus: ["Academic Development", "Subject Exploration", "SSC Equivalence Pathway"],
  },
  {
    id: "wace",
    label: "Years 11–12 · WACE",
    short: "WACE",
    dark: "A Recognised Qualification.",
    purple: "Multiple Future Pathways.",
    summary: "Senior secondary courses leading towards the Western Australian Certificate of Education and future study pathways.",
    body: [
      "The Western Australian Certificate of Education (WACE) is the senior secondary qualification awarded to students who successfully meet the prescribed requirements.",
      "Students select courses aligned with their interests and future goals, with pathways towards university, vocational education and employment.",
      "Eligible students may also pursue Higher Secondary School Certificate (HSSC) equivalence in Pakistan, subject to IBCC requirements.",
    ],
    focus: ["Senior Secondary Qualification", "University Preparation", "HSSC Equivalence Pathway"],
  },
  {
    id: "ausmat",
    label: "AUSMAT · Year 12",
    short: "One-Year Year 12 Pathway",
    dark: "An Accelerated Pathway",
    purple: "to Higher Education.",
    summary: "An accelerated senior secondary programme for eligible students, with WACE certification subject to applicable requirements.",
    body: [
      "The Australian Matriculation (AUSMAT) programme offers eligible students a one-year senior secondary pathway based on Western Australian Year 12 courses.",
      "Students undertake an intensive programme of study that may lead to WACE certification, subject to satisfying the applicable requirements.",
      "AUSMAT provides an alternative route towards university admission in Australia and internationally.",
    ],
    focus: ["One-Year Programme", "WACE Pathway", "University Preparation"],
  },
];

const areas = [
  { name: "English", text: "Communication, reading, writing and language skills.", icon: "M4 5h7v15H4zM13 5h7v15h-7zM6.5 9h2M15.5 9h2M6.5 12h2M15.5 12h2" },
  { name: "Mathematics", text: "Numeracy, logical reasoning and problem-solving.", icon: "M5 7h6M8 4v6M14 7h6M5 15l6 6M11 15l-6 6M14 16h6M14 20h6" },
  { name: "Science", text: "Scientific inquiry, investigation and understanding the natural world.", icon: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" },
  { name: "Humanities and Social Sciences", text: "History, geography, civics, citizenship and economics.", icon: "M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-7 9 7z" },
  { name: "Technologies", text: "Digital literacy, design thinking and technological solutions.", icon: "M4 5h16v11H4zM2 20h20M9 9l-2 2 2 2M15 9l2 2-2 2" },
  { name: "The Arts", text: "Creativity, expression and artistic understanding.", icon: "M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-2.500S14 16 16 16h2c2 0 3-1.500 3-4 0-5-4-9-9-9zM7.500 12h.01M10 8h.01M15 8h.01" },
  { name: "Health and Physical Education", text: "Physical wellbeing, healthy living and personal development.", icon: "M12 20S3 15 3 8.500A4.500 4.500 0 0 1 12 6a4.500 4.500 0 0 1 9 2.500C21 15 12 20 12 20zM6 12h3l2-3 2 6 2-3h3" },
  { name: "Languages", text: "Language proficiency and intercultural understanding.", icon: "M3 4h12v9H8l-5 4zM17 9h4v11l-4-3h-7v-1" },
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

const cube = ["English", "Mathematics", "Science", "Technologies", "The Arts", "Languages"];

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

const jump = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const short: Record<string, string> = { "Humanities and Social Sciences": "Humanities", "Health and Physical Education": "Health & PE" };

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
          <svg viewBox="0 0 24 24"><path d={a.icon} /></svg>
          <span>{short[a.name] ?? a.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="cu-steps" data-row>
      <article className="cu-explore" data-3d="left">
        <small>Compulsory years</small>
        <h3>Discover <span>Your Strengths</span></h3>
        {tiles(false)}
        <p>Broad learning across the compulsory years gives students opportunities to discover their strengths, interests and abilities.</p>
      </article>
      <span className="cu-next" aria-hidden="true">→</span>
      <article className="cu-choose" data-3d="right">
        <small>Years 11 and 12</small>
        <h3>Choose <span>Your Courses</span></h3>
        {tiles(true)}
        <p>As students progress towards Years 11 and 12, they can select senior secondary courses aligned with their academic interests and future education pathways.</p>
      </article>
    </div>
  );
}

export default function CurriculumScrollPage() {
  const scope = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

  // links such as /curriculum/#learning-areas land on their section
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
        gsap.fromTo(".cu-line-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".cu-stages", start: "top 70%", end: "bottom 70%", scrub: true } });
        // the cube turns as the hero scrolls away
        gsap.to(".cu-cube-turn", { rotationY: 220, rotationX: 25, ease: "none", scrollTrigger: { trigger: ".cu-hero", start: "top top", end: "bottom top", scrub: 0.8 } });

        const amount = root.querySelector<HTMLElement>("[data-amount]")!;
        const state = { v: 0 };
        gsap.to(state, {
          v: 50000,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: amount, start: "top 90%", once: true },
          onUpdate: () => (amount.textContent = Math.round(state.v).toLocaleString("en-US")),
        });
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  return (
    <div className="opx-root cu-root" id="main-content" ref={scope}>
      <Metadata
        title="Western Australian Curriculum · WAEN"
        description="Explore the Western Australian Curriculum: a government-established education framework from Kindergarten to senior secondary education."
        canonical="https://waen.com.au/curriculum/"
      />

      <header className="opx-hero cu-hero" id="overview">
        <div className="opx-sky" aria-hidden="true">
          <span className="opx-blob opx-blob--a" />
          <span className="opx-blob opx-blob--b" />
        </div>
        <div className="opx-wrap opx-hero-inner">
          <div className="opx-hero-copy">
            <Title as="h1" className="opx-title--hero" dark="Western Australian Standards." purple="Global Opportunities." />
            <div className="cu-block" data-reveal>
              <p className="opx-hero-intro">
                The Western Australian Curriculum is a government-established education framework developed for schools in
                Western Australia and delivered internationally through authorized programs.
              </p>
              <p className="opx-hero-intro">
                It provides a structured learning journey from Kindergarten to senior secondary education, developing
                knowledge, practical skills, critical thinking and readiness for future opportunities.
              </p>
            </div>
          </div>

          <div className="cu-stage" aria-hidden="true">
            <span className="cu-ring" />
            <div className="cu-cube-tilt">
              <div className="cu-cube-turn">
                <div className="cu-cube">
                  {cube.map((face, i) => (
                    <div className={`cu-face cu-face--${i + 1}`} key={face}>
                      <svg viewBox="0 0 24 24"><path d={areas.find((a) => a.name === face)!.icon} /></svg>
                      {face}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <span className="cu-shadow" />
          </div>
        </div>
      </header>

      <section className="cu-section" id="framework">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="01" text="A Government-Established Education Framework" />
            <Title dark="Defined Standards." purple="Trusted Education." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">
                The Western Australian Curriculum operates within the education framework of the Government of Western
                Australia.
              </p>
              <p className="cu-lead">
                The <strong>School Curriculum and Standards Authority (SCSA)</strong> is an independent statutory authority
                responsible for curriculum, assessment, achievement standards and senior secondary certification.
              </p>
              <p className="cu-lead">
                This ensures clearly defined learning expectations and consistent standards of student achievement.
              </p>
            </div>
          </div>
          <div className="cu-chain" data-row>
            {framework.map((f, i) => (
              <article className="cu-link-card" data-3d={["left", "up", "right"][i]} key={f.num}>
                <b>{f.num}</b>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="pathways">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="02" text="A Connected Education Pathway" />
            <Title dark="One Education Framework." purple="Multiple Pathways." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">
                The Western Australian Curriculum offers a structured progression from Kindergarten through senior secondary
                schooling, with clearly defined learning expectations at each stage.
              </p>
              <p className="cu-lead">
                Students build essential knowledge and capabilities before progressing towards recognised qualifications,
                higher education and future career opportunities.
              </p>
            </div>
          </div>

          <ol className="cu-quick">
            {stages.map((s, i) => (
              <li key={s.id} data-reveal>
                <button type="button" onClick={() => jump(s.id)}>
                  <b>0{i + 1}</b>
                  <strong>{s.label}</strong>
                  <em>{s.short}</em>
                  <span>{s.summary}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="cu-stages">
            <span className="cu-line" aria-hidden="true"><span className="cu-line-fill" /></span>
            {stages.map((s, i) => (
              <article className="cu-row" id={s.id} key={s.id}>
                <div className="cu-card" data-3d={i % 2 ? "right" : "left"}>
                  <p className="cu-tag">0{i + 1} · {s.label}</p>
                  <Title as="h3" className="cu-card-title" dark={s.dark} purple={s.purple} />
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <small>Key Focus</small>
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

      <section className="cu-section" id="learning-areas">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="03" text="What Do Students Learn?" />
            <Title dark="Broad Learning. Connected Knowledge." purple="Real-World Application." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">
                The Western Australian Curriculum provides a broad education through eight learning areas, enabling students
                to develop knowledge, practical skills and capabilities across different disciplines.
              </p>
              <p className="cu-lead">
                Rather than focusing solely on individual subjects, the curriculum encourages students to make connections
                between learning areas, apply their understanding and develop a wider perspective of the world.
              </p>
            </div>
          </div>

          <div className="opx-center cu-gap">
            <p className="opx-pill" data-reveal>Eight Learning Areas</p>
            <Title dark="A Balanced Foundation" purple="for Every Learner." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">The Western Australian Curriculum encompasses eight core learning areas:</p>
            </div>
          </div>
          <div className="cu-areas">
            {areas.map((a, i) => (
              <article className="cu-area" data-3d="flip" key={a.name}>
                <div className="cu-area-top">
                  <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d={a.icon} /></svg></i>
                  <b>0{i + 1}</b>
                </div>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>

          <div className="cu-extra" data-3d="up">
            <div>
              <small>Additional Subjects for Pakistani Students</small>
              <p>
                The Western Australian Curriculum encompasses 8 learning areas with addition of two areas for Pakistani
                students.
              </p>
              <p>
                Islamic Studies and Pakistan Studies may be incorporated to address applicable national education
                requirements, alongside relevant language requirements.
              </p>
            </div>
            <ul>
              <li><b>09</b>Islamic Studies</li>
              <li><b>10</b>Pakistan Studies</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="integrated-learning">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="04" text="Integrated Learning" />
            <Title dark="Connecting Subjects." purple="Deepening Understanding." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">Learning does not always happen within the boundaries of a single subject.</p>
              <p className="cu-lead">
                The Western Australian Curriculum provides opportunities for teachers to connect knowledge and skills across
                learning areas through inquiry, projects and real-world challenges.
              </p>
              <p className="cu-lead">For example, a project on environmental sustainability may integrate:</p>
            </div>
          </div>

          <div className="cu-project">
            <div className="cu-core" data-reveal>
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 19C5 9 11 4 20 4c0 10-5 16-15 15zM5 19c3-6 6-8 10-10" /></svg>
              </span>
              Environmental Sustainability
            </div>
            {subjects.map((s, i) => (
              <article className={`cu-subject cu-subject--${i + 1}`} data-3d={["left", "right", "left", "right", "up"][i]} key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <p className="cu-block cu-note" data-reveal>
            This approach runs from K to Y6 and helps students understand how different disciplines work together while
            maintaining the learning expectations of each subject.
          </p>
        </div>
      </section>

      <section className="cu-section" id="capabilities">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="05" text="Capabilities Beyond Subject Knowledge" />
            <Title dark="Developing Skills" purple="for Learning and Life." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">Students also develop general capabilities, including critical thinking, communication, problem-solving and collaboration.</p>
              <p className="cu-lead">Alongside subject knowledge, students develop seven general capabilities:</p>
            </div>
          </div>
          <div className="cu-caps">
            {capabilities.map((c, i) => (
              <div className="cu-cap" data-3d="flip" key={c}>
                <b>{i + 1}</b>
                <span>{c}</span>
              </div>
            ))}
          </div>
          <p className="cu-block cu-note" data-reveal>
            These capabilities support students in analyzing information, communicating effectively, working
            collaboratively and responding to unfamiliar challenges.
          </p>
        </div>
      </section>

      <section className="cu-section cu-section--tint" id="breadth">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="06" text="Breadth Before Specialisation" />
            <Title dark="Explore Widely." purple="Choose Confidently." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead"><strong>Broad Learning. Greater Possibilities.</strong> This broad foundation supports informed subject choices and greater specialization in senior secondary education.</p>
            </div>
          </div>
          <BreadthSteps />
          <p className="cu-block cu-note" data-reveal>This progression combines a broad educational foundation with opportunities for greater specialization.</p>
        </div>
      </section>

      <section className="cu-section" id="global">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="07" text="Global Reach. Greater Opportunities." />
            <Title dark="An International Education" purple="with Pathways Beyond School." />
          </div>
          <div className="cu-global">
            <div className="cu-globe" data-reveal><OpportunityVisual id="globe" /></div>
            <div className="cu-global-copy">
              <article data-3d="right">
                <p>
                  The Western Australian Curriculum programs have an established international presence, connecting students
                  across multiple countries through a common framework of curriculum and achievement standards.
                </p>
              </article>
              <article data-3d="right">
                <p>
                  The Western Australian Certificate of Education (WACE) supports applications to universities in
                  Australia and internationally, subject to admission requirements.
                </p>
              </article>
              <article className="cu-award" data-3d="up">
                <strong>AUD <span data-amount>50,000</span></strong>
                <p>
                  Eligible WACE graduates may also access university scholarship opportunities, including awards of up to
                  AUD 50,000 at participating institutions, subject to scholarship-specific criteria and availability.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="cu-section cu-section--tint">
        <div className="opx-wrap">
          <div className="cu-cta opx-center">
            <img src="/assets/waen-crest.png" alt="WAEN logo" data-reveal />
            <Title dark="Different Subjects. Connected Learning." purple="Greater Possibilities." />
            <div className="cu-block" data-reveal>
              <p className="cu-lead">
                An education that encourages students not only to acquire knowledge, but to connect, apply and build upon it.
              </p>
            </div>
            <div className="opx-cta-links" data-reveal>
              <button type="button" className="opx-btn cu-btn" onClick={() => jump("pathways")}>
                Explore Education Pathways <span aria-hidden="true">↑</span>
              </button>
              <Link to="/wace/#assessment" className="opx-btn opx-btn--soft">
                Discover Teaching &amp; Assessment <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
