import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import "../opportunities/OpportunitiesScrollPage.css";
import "./CeoMessagePage.css";

const CUTOUT = "/assets/ceo/zahoor-cutout.webp";
const FTI = "/assets/ceo/fti-logo.png";
const CREST = "/assets/waen-crest.png";

// The message is written from WAEN's published overview, mission and support pages.
const letter = [
  {
    tag: "Welcome",
    text: "Assalam-o-Alaikum, and welcome to the Western Australian Education Network. WAEN is dedicated to bringing world-class learning opportunities to Pakistan through the internationally recognized Western Australian Curriculum.",
  },
  {
    tag: "What we believe",
    text: "Quality education extends beyond the classroom. Through innovation, strategic partnerships and a commitment to excellence, we want our schools to offer internationally aligned learning, and our students to gain the knowledge, skills and confidence to thrive in a connected world.",
  },
  {
    tag: "To students and parents",
    text: "Every child deserves a clear path. From Kindergarten to Year 12, through WACE and AUSMAT, together with IBCC equivalence pathways in Pakistan, students can plan for higher education at home and abroad. We encourage them to pursue achievement, creativity, leadership and responsibility.",
  },
  {
    tag: "To schools and teachers",
    text: "No school should have to implement alone. We stand beside school leaders and teachers with curriculum implementation, professional development, assessment guidance and school readiness support.",
  },
  {
    tag: "Our promise",
    text: "Years of guiding students have taught me that honest and ethical advice matters. At WAEN we carry that integrity into everything we do. I warmly invite you to be part of this journey.",
  },
];

const mission = [
  "Deliver internationally benchmarked education through the Western Australian Curriculum.",
  "Support schools in implementing high-quality teaching and learning practices.",
  "Provide continuous professional development for educators.",
  "Promote research, innovation, and evidence-based educational practices.",
  "Create pathways for students to access higher education opportunities worldwide.",
];

const values = ["Academic Excellence", "Integrity", "Innovation", "Collaboration", "Student-Centred Learning", "Continuous Improvement", "Global Perspective"];

const stats = [
  { value: 20, text: "Years of Excellence" },
  { value: 11000, text: "Success Stories" },
  { value: 300, text: "University Network" },
];

const history = [
  ["2006", "FTI Consultants established"],
  ["2007", "IELTS Preparation Centre"],
  ["2011", "Wazirabad Branch"],
  ["2014", "London Office"],
  ["2015", "5,000+ Success Stories"],
  ["2016", "Head Office land in Gujranwala"],
  ["2018", "New 4-Storey Headquarters"],
  ["2019", "Ali Pur Chatha & Bahawalpur Branches"],
  ["2023", "Islamabad Branch"],
  ["2025", "10,000+ Success Stories"],
  ["2025", "Sialkot Office"],
  ["2026", "Mall of Gujranwala Branch"],
];

function Title({ as: Tag = "h2", dark, purple, className = "opx-title--chapter" }: { as?: "h1" | "h2"; dark: string; purple: string; className?: string }) {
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

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function CeoMessagePage() {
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
          start: "top 94%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09, ease: "waen-flow", overwrite: true }),
        });
        gsap.utils.toArray<HTMLElement>("[data-words]", root).forEach((el) => {
          gsap.from(el.querySelectorAll(".opx-w"), { y: 55, autoAlpha: 0, rotateX: -70, duration: 0.9, stagger: 0.07, ease: "back.out(1.5)", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
        });

        // the portrait rises out of its portal while the orbit assembles around it
        const intro = gsap.timeline({ defaults: { ease: "waen-flow" } });
        intro
          .from(".ceo-disc", { scale: 0.2, autoAlpha: 0, duration: 1.1 })
          .from(".ceo-person img", { yPercent: 104, duration: 1.2 }, 0.25)
          .from(".ceo-halo, .ceo-ring3d", { autoAlpha: 0, duration: 1 }, 0.7);
        const area = root.querySelector<HTMLElement>(".ceo-hero")!;
        const move = (e: PointerEvent) => {
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          gsap.to(".ceo-orbit", { rotationY: x * 22, rotationX: -y * 12, duration: 0.8, overwrite: "auto" });
        };
        const leave = () => {
          gsap.to(".ceo-orbit", { rotationX: 0, rotationY: 0, duration: 1 });
        };
        area.addEventListener("pointermove", move);
        area.addEventListener("pointerleave", leave);
        gsap.to(".ceo-stage", { y: 50, ease: "none", scrollTrigger: { trigger: area, start: "top top", end: "bottom top", scrub: true } });

        // message cards swing in, their cubes roll, and the words light up
        gsap.utils.toArray<HTMLElement>(".ceo-row", root).forEach((row) => {
          const card = row.querySelector(".ceo-card");
          const dir = row.dataset.side === "right" ? -1 : 1;
          const scrub = { trigger: row, start: "top 96%", end: "top 62%", scrub: 0.6 };
          gsap.fromTo(card, { transformPerspective: 1300, rotationY: 42 * dir, rotationX: 18, x: -90 * dir, autoAlpha: 0.05 }, { rotationY: 0, rotationX: 0, x: 0, autoAlpha: 1, ease: "none", scrollTrigger: scrub });
          gsap.fromTo(row.querySelector(".ceo-roll"), { rotationZ: -180 * dir, scale: 0.3 }, { rotationZ: 0, scale: 1, ease: "none", scrollTrigger: scrub });
          gsap.fromTo(row.querySelectorAll(".ceo-word"), { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: row, start: "top 80%", end: "top 44%", scrub: 0.5 } });
        });

        gsap.from(".ceo-mission li", { rotationX: -80, y: 90, autoAlpha: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 0.9, stagger: 0.12, ease: "back.out(1.5)", scrollTrigger: { trigger: ".ceo-mission", start: "top 90%", once: true } });
        gsap.from(".ceo-values li", { rotationX: -90, y: 40, autoAlpha: 0, transformPerspective: 600, duration: 0.7, stagger: 0.09, ease: "back.out(1.7)", scrollTrigger: { trigger: ".ceo-values", start: "top 92%", once: true } });
        gsap.from(".ceo-history li", { rotationY: 90, autoAlpha: 0, transformPerspective: 700, duration: 0.7, stagger: 0.07, ease: "back.out(1.5)", scrollTrigger: { trigger: ".ceo-history", start: "top 90%", once: true } });
        gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((el) => {
          const state = { v: 0 };
          gsap.to(state, { v: Number(el.dataset.count), duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 98%", once: true }, onUpdate: () => (el.textContent = Math.round(state.v).toLocaleString("en-US")) });
        });

        return () => {
          area.removeEventListener("pointermove", move);
          area.removeEventListener("pointerleave", leave);
        };
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  return (
    <div className="opx-root ceo-root" id="main-content" ref={scope}>
      <Metadata
        title="CEO Message · Zahoor Elahi"
        description="Message from Zahoor Elahi, Chief Executive Officer of the Western Australian Education Network."
        canonical="https://waen.com.au/ceo-message/"
      />

      <header className="ceo-hero">
        <div className="opx-wrap ceo-hero-grid">
          <div className="ceo-intro">
            <p className="opx-pill" data-reveal>Message from the CEO</p>
            <Title as="h1" className="opx-title--hero" dark="Zahoor" purple="Elahi." />
            <p className="ceo-role" data-reveal>Chief Executive Officer · WAEN</p>
            <blockquote className="ceo-block" data-reveal>
              Western Australian Curriculum, brought closer to every school and student in Pakistan.
            </blockquote>
            <button type="button" className="opx-btn ceo-btn" onClick={() => jump("message")} data-reveal>
              Read the message <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div className="ceo-stage">
            <div className="ceo-orbit">
              <span className="ceo-halo" aria-hidden="true" />
              <div className="ceo-disc" aria-hidden="true">
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="82" />
                  <circle cx="100" cy="100" r="62" strokeDasharray="2 7" />
                  {[24, 52, 82].map((rx) => (
                    <ellipse cx="100" cy="100" rx={rx} ry="82" key={rx} />
                  ))}
                  <path d="M18 100h164M30 60h140M30 140h140" />
                </svg>
              </div>
              <span className="ceo-ring3d" aria-hidden="true"><i /><i /></span>
              <div className="ceo-person">
                <img src={CUTOUT} alt="Zahoor Elahi, Chief Executive Officer of WAEN" width="1147" height="1638" />
              </div>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span className={`ceo-spark ceo-spark--${n}`} aria-hidden="true" key={n} />
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="ceo-section ceo-section--tint" id="message">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>A letter to our community</p>
            <Title dark="Education That" purple="Opens the World." />
          </div>
          <article className="ceo-letter">
            {letter.map((part, i) => (
              <div className="ceo-row" data-side={i % 2 ? "right" : "left"} key={part.tag}>
                <div className="ceo-cube-box" aria-hidden="true">
                  <div className="ceo-roll">
                    <div className="ceo-cube" style={{ animationDelay: `${-i * 2.2}s` }}>
                      {[0, 1, 2, 3].map((face) => (
                        <span key={face}>{face % 2 ? <img src={CREST} alt="" /> : String(i + 1).padStart(2, "0")}</span>
                      ))}
                      <span /><span />
                    </div>
                  </div>
                  <i />
                </div>
                <section className="ceo-card">
                  <h3>{part.tag}</h3>
                  <p>
                    {part.text.split(" ").map((w, n) => (
                      <Fragment key={n}><span className="ceo-word">{w}</span>{" "}</Fragment>
                    ))}
                  </p>
                </section>
              </div>
            ))}
            <footer data-reveal>
              <span className="ceo-sign">Zahoor Elahi</span>
              <small>Chief Executive Officer, Western Australian Education Network</small>
            </footer>
          </article>
        </div>
      </section>
      <section className="ceo-section">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>What guides us</p>
            <Title dark="Our Vision" purple="& Mission." />
          </div>
          <blockquote className="ceo-vision" data-reveal>
            <small>Vision</small>
            To become a leading provider of internationally recognized education by empowering schools, educators, and students through innovation, quality, and academic excellence.
          </blockquote>
          <ol className="ceo-mission">
            {mission.map((m, i) => (
              <li key={m}>
                <b>{i + 1}</b>
                <p>{m}</p>
              </li>
            ))}
          </ol>
          <ul className="ceo-values" aria-label="Our values">
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ceo-section ceo-section--tint">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>Experience behind the leadership</p>
            <Title dark="A Journey With" purple="FTI Consultants." />
            <img className="ceo-fti" src={FTI} alt="FTI Consultants logo" data-reveal />
            <p className="ceo-lead" data-reveal>
              Zahoor Elahi is also the Founder &amp; CEO of FTI Consultants, an overseas education consultancy with a
              presence in Pakistan and the UK, guiding students in choosing the right programme and institution.
            </p>
          </div>
          <ul className="ceo-stats" data-reveal>
            {stats.map((s) => (
              <li key={s.text}>
                <strong><span data-count={s.value}>{s.value.toLocaleString("en-US")}</span>+</strong>
                {s.text}
              </li>
            ))}
          </ul>
          <ol className="ceo-history">
            {history.map(([year, title]) => (
              <li key={title}><b>{year}</b>{title}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ceo-section">
        <div className="opx-wrap">
          <div className="ceo-cta opx-center">
            <img src={CREST} alt="" data-reveal />
            <Title dark="Let Us Build" purple="The Future Together." />
            <div className="opx-cta-links" data-reveal>
              <Link className="opx-btn ceo-btn" to="/contact-us/">Contact WAEN <span aria-hidden="true">→</span></Link>
              <Link className="opx-btn opx-btn--soft" to="/for-schools/eoi/">Expression of Interest <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
