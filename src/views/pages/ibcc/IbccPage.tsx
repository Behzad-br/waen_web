import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import { PathwayIcon } from "../opportunities/OpportunityVisuals";
import "../opportunities/OpportunitiesScrollPage.css";
import "./IbccPage.css";

const LOGO = "/assets/ibcc/ibcc-logo.png";
const WAEN = "/assets/waen-crest.png";

const countries = [
  { num: "01", name: "Australia", text: "Western Australian Curriculum", img: "/assets/ibcc/australia.jpg", alt: "Sydney Opera House and Harbour Bridge" },
  { num: "02", name: "Pakistan", text: "IBCC qualification recognition", img: "/assets/ibcc/pakistan.jpg", alt: "Faisal Mosque in Islamabad on a clear day" },
];

const framework = [
  { num: "01 / Year 10", title: "SSC Equivalence", text: "Potential Science Group recognition through prescribed subject requirements." },
  { num: "02 / WACE", title: "HSSC Equivalence", text: "A senior secondary pathway with academic-group-aligned subject combinations." },
  { num: "03 / Future", title: "Local & International Options", text: "Qualification recognition can support planning for further study in Pakistan and abroad." },
];

const journey = [
  { tag: "01 / Learn", title: "Curiosity in every classroom", img: "/assets/opportunities/classroom.jpg", alt: "Students writing in class with their teacher" },
  { tag: "02 / Explore", title: "Skills for the real world", img: "/assets/opportunities/discussion.jpg", alt: "Students working together with laptops" },
  { tag: "03 / Progress", title: "Possibilities beyond graduation", img: "/assets/opportunities/graduates.jpg", alt: "Graduates in gowns" },
];

const experience = [
  { tag: "01 / Discover", title: "Learning that connects", img: "/gallery/waen-corridor.webp", alt: "Students walking through a bright school corridor" },
  { tag: "02 / Progress", title: "Pathways beyond borders", img: "/assets/opportunities/campus.jpg", alt: "Students walking across a university campus" },
  { tag: "03 / Achieve", title: "Every step has purpose", img: "/assets/opportunities/books.jpg", alt: "Books and study notes on a library table" },
];

function Gallery({ items }: { items: typeof journey }) {
  return (
    <div className="ib-gallery">
      {items.map((g) => (
        <figure className="ib-shot" data-flip key={g.title}>
          <div><img src={g.img} alt={g.alt} loading="lazy" /></div>
          <figcaption><small>{g.tag}</small><strong>{g.title}</strong></figcaption>
        </figure>
      ))}
    </div>
  );
}
const GUIDELINES = "https://ibcc.edu.pk/equivalence-intro/australian-qualification/";

const subjectGroups = [
  {
    place: "For Students Studying in Pakistan",
    count: 8,
    word: "Eight",
    subjects: ["English", "Mathematics", "Urdu", "Islamic Studies", "Pakistan Studies", "Three approved elective subjects"],
  },
  {
    place: "For Students Studying Overseas",
    count: 5,
    word: "Five",
    subjects: ["English", "Mathematics", "Three approved elective subjects"],
  },
];

const pathways = [
  { title: "Pre-Medical", text: "Medicine, healthcare and biological sciences." },
  { title: "Pre-Engineering", text: "Engineering, mathematics and applied sciences." },
  { title: "Computer Science", text: "Computing, software and technology-related disciplines." },
  { title: "Business", text: "Commerce, accounting, finance and management." },
];

function Title({ as: Tag = "h2", dark, purple, className = "" }: { as?: "h1" | "h2"; dark: string; purple: string; className?: string }) {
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
    <p className="opx-eyebrow ib-eyebrow" data-reveal>
      <span className="opx-eyebrow-num">{num}</span>
      {text}
    </p>
  );
}

export default function IbccPage() {
  const scope = useRef<HTMLDivElement>(null);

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
        // photo and info cards swing into place in 3D as they scroll up
        gsap.utils.toArray<HTMLElement>("[data-flip]", root).forEach((el) => {
          const side = el.dataset.flip;
          gsap.fromTo(
            el,
            { transformPerspective: 1100, rotationX: side ? 0 : 38, rotationY: side === "left" ? 34 : side === "right" ? -34 : 0, y: 80, autoAlpha: 0.15 },
            { rotationX: 0, rotationY: 0, y: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 99%", end: "top 66%", scrub: 0.6 } },
          );
        });
        // the two country windows swing open like doors while the flight route draws itself
        const world = { trigger: ".ib-world", start: "top 88%", end: "top 28%", scrub: 0.7 };
        gsap.fromTo(".ib-arc", { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", ease: "none", scrollTrigger: world });
        gsap.utils.toArray<HTMLElement>("[data-gate]", root).forEach((gate) => {
          const dir = gate.dataset.gate === "left" ? 1 : -1;
          gsap.fromTo(gate, { transformPerspective: 1200, rotationY: 75 * dir, x: -90 * dir, scale: 0.75, autoAlpha: 0 }, { rotationY: 0, x: 0, scale: 1, autoAlpha: 1, ease: "none", scrollTrigger: world });
        });
        // each window leans towards the pointer
        const cleanups = gsap.utils.toArray<HTMLElement>("[data-tilt]", root).map((el) => {
          const move = (e: PointerEvent) => {
            const box = el.getBoundingClientRect();
            gsap.to(el, { transformPerspective: 900, rotationY: ((e.clientX - box.left) / box.width - 0.5) * 16, rotationX: -((e.clientY - box.top) / box.height - 0.5) * 14, duration: 0.5 });
          };
          const leave = () => gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.7 });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          };
        });
        mm.add("(min-width: 1px)", () => () => cleanups.forEach((off) => off()));
        // subject chips fly in one after another, and the big number counts up
        gsap.utils.toArray<HTMLElement>("[data-group]", root).forEach((card) => {
          const trigger = { trigger: card, start: "top 92%", once: true };
          gsap.from(card.querySelectorAll("li"), { x: -34, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "back.out(1.6)", scrollTrigger: trigger });
          const num = card.querySelector<HTMLElement>("[data-count]")!;
          const state = { v: 0 };
          gsap.to(state, {
            v: Number(num.dataset.count),
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: trigger,
            onUpdate: () => (num.textContent = String(Math.round(state.v))),
          });
          gsap.fromTo(card.querySelector(".ib-ring-fill"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", scrollTrigger: trigger });
        });
        gsap.from(root.querySelectorAll(".ib-slot"), {
          scale: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".ib-meter", start: "top 88%", once: true },
        });
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  return (
    <div className="opx-root ib-root" id="main-content" ref={scope}>
      <Metadata
        title="IBCC Equivalence & Pathways · Western Australia Education Network"
        description="Explore Western Australian Year 10 SSC and WACE HSSC equivalence pathways through IBCC in Pakistan."
        canonical="https://waen.com.au/pathways/"
      />

      <header className="opx-hero ib-hero">
        <div className="opx-sky" aria-hidden="true">
          <span className="opx-blob opx-blob--a" />
          <span className="opx-blob opx-blob--b" />
        </div>
        <div className="opx-wrap opx-hero-inner">
          <div className="opx-hero-copy">
            <p className="opx-pill" data-reveal>IBCC Equivalence</p>
            <Title as="h1" className="opx-title--hero" dark="Global Education." purple="Local Recognition." />
            <p className="opx-hero-intro" data-reveal>
              The Western Australian Curriculum pathway connects international learning with Pakistan's national
              qualification framework through the Inter Boards Coordination Commission (<abbr className="ib-abbr" title="Inter Boards Coordination Commission">IBCC</abbr>).
            </p>
            <p className="opx-hero-intro" data-reveal>
              <abbr className="ib-abbr" title="Inter Boards Coordination Commission">IBCC</abbr> assesses eligible qualifications for equivalence with Pakistan's Secondary School Certificate (<abbr className="ib-abbr" title="Secondary School Certificate">SSC</abbr>)
              and Higher Secondary School Certificate (<abbr className="ib-abbr" title="Higher Secondary School Certificate">HSSC</abbr>), subject to prescribed academic and documentation
              requirements.
            </p>
          </div>

          <div className="ib-emblem">
            <div className="ib-logos">
              <figure className="ib-party">
                <div className="ib-seal">
                  <span className="ib-halo" aria-hidden="true" />
                  <span className="ib-orbit" aria-hidden="true"><i /><i /></span>
                  <img src={WAEN} alt="Western Australia Education Network (WAEN) Pakistan logo" />
                </div>
                <figcaption><strong>WAC</strong>Western Australian Curriculum</figcaption>
              </figure>
              <span className="ib-link" aria-hidden="true"><b /></span>
              <figure className="ib-party">
                <div className="ib-seal ib-seal--b">
                  <span className="ib-halo" aria-hidden="true" />
                  <span className="ib-orbit" aria-hidden="true"><i /><i /></span>
                  <img src={LOGO} alt="Inter Boards Coordination Commission (IBCC) logo" width="512" height="512" />
                </div>
                <figcaption><strong>IBCC</strong>Equivalence in Pakistan</figcaption>
                <span className="ib-drop" aria-hidden="true" />
                <div className="ib-pair" data-reveal>
                  <div className="ib-chip ib-chip--solid">SSC</div>
                  <div className="ib-chip ib-chip--solid">HSSC</div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </header>

      <section className="ib-section">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>One education pathway · More possibilities</p>
            <Title className="opx-title--chapter" dark="Two Countries." purple="One Connected Pathway." />
          </div>
          <div className="ib-world">
            <svg className="ib-arc" viewBox="0 0 1000 150" aria-hidden="true">
              <path id="ib-route" d="M250 142C350-14 650-14 750 142" fill="none" stroke="#a589cf" strokeWidth="3" strokeDasharray="9 10" strokeLinecap="round" />
              <circle cx="250" cy="142" r="7" fill="#5b3490" />
              <circle cx="750" cy="142" r="7" fill="#b38b4d" />
              {[0, 1.5, 3].map((begin) => (
                <circle r="5" fill="#b38b4d" key={begin}>
                  <animateMotion dur="4.5s" begin={`${begin}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#ib-route" /></animateMotion>
                </circle>
              ))}
              <g>
                <circle r="25" fill="#5b3490" stroke="#fff" strokeWidth="4" />
                <path transform="translate(-16 -16) scale(1.34)" fill="#fff" d="M21.5 12c0-.9-.8-1.5-1.8-1.5H15L10 3H8l2.500 7.500H6L4.200 8H3l1 4-1 4h1.200L6 13.500h4.500L8 21h2l5-7.500h4.700c1 0 1.800-.6 1.800-1.500z" />
                <animateMotion dur="5s" repeatCount="indefinite" rotate="auto"><mpath href="#ib-route" /></animateMotion>
              </g>
            </svg>
            <div className="ib-gates">
              {countries.map((c, i) => (
                <figure className="ib-gate" data-gate={i ? "right" : "left"} key={c.name}>
                  <div className="ib-tilt" data-tilt>
                    <div className="ib-window"><img src={c.img} alt={c.alt} loading="lazy" width="1280" /></div>
                  </div>
                  <span className="ib-floor" aria-hidden="true"><i /><i /></span>
                  <figcaption>
                    <b>{c.num}</b>
                    <span><strong>{c.name}</strong>{c.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="opx-center ib-gap">
            <p className="opx-pill" data-reveal>The recognition framework</p>
            <Title className="opx-title--chapter" dark="Two Systems." purple="One Connected Future." />
          </div>
          <div className="ib-frame">
            {framework.map((x) => (
              <article className="ib-framecard" data-flip key={x.title}>
                <small>{x.num}</small>
                <h4>{x.title}</h4>
                <p>{x.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ib-section ib-section--tint">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="01" text="Year 10 — SSC Equivalence" />
            <Title className="opx-title--chapter" dark="International Curriculum." purple="Secondary School Recognition." />
            <p className="ib-lead" data-reveal>
              Students completing the Western Australian Year 10 programme may qualify for SSC (Science Group)
              equivalence, provided they satisfy IBCC's prescribed subject requirements.
            </p>
          </div>
          <div className="ib-groups">
            {subjectGroups.map((g) => (
              <article className="ib-group" data-group data-reveal key={g.place}>
                <div className="ib-group-head">
                  <div className="ib-ring">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      <circle cx="50" cy="50" r="43" className="ib-ring-track" />
                      <circle cx="50" cy="50" r="43" pathLength={1} className="ib-ring-fill" />
                    </svg>
                    <b data-count={g.count}>{g.count}</b>
                  </div>
                  <div>
                    <h3>{g.place}</h3>
                    <p>{g.word} subjects are required:</p>
                  </div>
                </div>
                <ul>
                  {g.subjects.map((s) => (
                    <li key={s}><span aria-hidden="true">✓</span>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ib-note" data-reveal>
            Year 10 achievement is assessed and reported by the school against SCSA's curriculum and achievement
            standards, without an external SCSA Year 10 public examination.
          </p>
          <div className="opx-center ib-gap">
            <p className="opx-pill" data-reveal>Western Australian Curriculum · A visual journey</p>
            <Title className="opx-title--chapter" dark="A World of Learning." purple="A Future Without Borders." />
            <p className="ib-lead" data-reveal>
              Discover the learning environments, practical skills and higher education possibilities connected to the
              Western Australian Curriculum pathway.
            </p>
          </div>
          <Gallery items={journey} />
        </div>
      </section>

      <section className="ib-section">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="02" text="WACE — HSSC Equivalence" />
            <Title className="opx-title--chapter" dark="Recognised" purple="Senior Secondary Pathways." />
            <p className="ib-lead" data-reveal>
              The Western Australian Certificate of Education (WACE), awarded by SCSA upon successful completion of its
              requirements, provides a pathway towards HSSC equivalence in Pakistan.
            </p>
            <p className="ib-lead" data-reveal>
              IBCC specifies a minimum of five and a maximum of six subjects, including compulsory and additional
              subjects aligned with the student's chosen academic group.
            </p>
            <div className="ib-meter" aria-label="Minimum five, maximum six subjects">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span className={`ib-slot ${n === 6 ? "ib-slot--max" : ""}`} key={n}>{n}</span>
              ))}
            </div>
            <p className="ib-meter-key" data-reveal>Minimum 5 · Maximum 6 subjects</p>
          </div>

          <h3 className="ib-sub" data-reveal>Four Academic <span>Pathways</span></h3>
          <div className="ib-paths">
            {pathways.map((p, i) => (
              <article className="ib-path" data-reveal key={p.title}>
                <PathwayIcon index={i} />
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <p className="ib-note" data-reveal>
            Each pathway has prescribed subject combinations that students should consider before selecting their senior
            secondary courses.
          </p>

          <div className="ib-atar" data-reveal>
            <div className="ib-atar-badge" aria-hidden="true">ATAR</div>
            <p>
              The Australian Tertiary Admission Rank (ATAR) is <strong>not required</strong> for IBCC equivalence. ATAR is
              a university admission ranking, whereas equivalence is based on academic qualifications and applicable
              requirements.
            </p>
          </div>
          <div className="opx-center ib-gap">
            <p className="opx-pill" data-reveal>The education experience</p>
            <Title className="opx-title--chapter" dark="Knowledge That" purple="Travels With You." />
          </div>
          <Gallery items={experience} />
        </div>
      </section>

      <section className="ib-section ib-section--tint">
        <div className="opx-wrap">
          <div className="opx-center">
            <Eyebrow num="03" text="Keeping Future Options Open" />
            <Title className="opx-title--chapter" dark="International Opportunities." purple="Local Continuity." />
          </div>
          <div className="opx-route ib-route" data-reveal aria-hidden="true">
            <span className="opx-route-end"><i><img src={LOGO} alt="" /></i>Pakistan</span>
            <span className="opx-route-line"><b /></span>
            <span className="opx-route-end">
              <i>
                <svg viewBox="0 0 24 24"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" /></svg>
              </i>
              Abroad
            </span>
          </div>
          <div className="opx-softcards">
            <article className="opx-softcard ib-card" data-reveal>
              <p>
                IBCC equivalence enables eligible students to seek recognition of their Western Australian qualifications
                within Pakistan's education framework.
              </p>
            </article>
            <article className="opx-softcard ib-card" data-reveal>
              <p>
                Combined with WACE's international higher education pathways, this allows families to plan for educational
                opportunities in Pakistan and abroad.
              </p>
            </article>
          </div>
          <div className="ib-duo">
            <div data-flip="left"><span aria-hidden="true">↗</span><p><strong>International opportunities</strong>Explore higher education pathways beyond borders.</p></div>
            <div data-flip="right"><span aria-hidden="true">✓</span><p><strong>Local continuity</strong>Understand how eligible qualifications may be recognised in Pakistan.</p></div>
          </div>
        </div>
      </section>

      <section className="ib-section">
        <div className="opx-wrap">
          <div className="ib-cta opx-center">
            <div className="ib-cta-logos" data-reveal><img src={WAEN} alt="WAEN logo" /><i aria-hidden="true">✦</i><img src={LOGO} alt="IBCC logo" /></div>
            <Title className="opx-title--chapter" dark="Study Globally." purple="Progress Locally." />
            <p className="ib-lead" data-reveal>
              Explore Western Australian Curriculum with a clear understanding of qualification recognition and future
              study pathways.
            </p>
            <div className="opx-cta-links" data-reveal>
              <Link to="/wace/" className="opx-btn ib-btn">Explore WACE Pathways <span aria-hidden="true">→</span></Link>
              <a href={GUIDELINES} target="_blank" rel="noopener noreferrer" className="opx-btn opx-btn--soft">
                Visit IBCC Equivalence Guidelines <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
