import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BadgeCheck, CircleCheck, Globe2, GraduationCap, HandCoins, Trophy } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import {
  faqCta,
  faqGroups,
  faqIntro,
  parentsPage,
  studentsPage,
  type OppAudiencePage,
  type OppChapter,
  type OppCta,
  type ScholarshipInfo,
} from "../../../models/opportunitiesScrollData";
import OpportunityVisual, { PathwayIcon } from "./OpportunityVisuals";
import "./OpportunitiesScrollPage.css";

type SectionId = "overview" | "parents" | "students" | "faqs";

function sectionFromPath(pathname: string): SectionId {
  if (pathname.includes("/parents")) return "parents";
  if (pathname.includes("/students")) return "students";
  if (pathname.includes("/faqs")) return "faqs";
  return "overview";
}

/* ───────────────────────── heading ───────────────────────── */

/** Splits a title into a dark half and a purple half (by sentence, otherwise by words). */
function splitTitle(title: string): [string, string] {
  const dot = title.indexOf(". ");
  if (dot > -1) return [title.slice(0, dot + 1), title.slice(dot + 2)];
  const words = title.split(" ");
  const cut = Math.floor(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

function Words({ text, tone }: { text: string; tone: "dark" | "purple" }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="opx-w">
            <span className={`opx-wi opx-wi--${tone}`}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

function Title({
  as: Tag = "h2",
  dark,
  purple,
  className = "",
}: {
  as?: "h1" | "h2";
  dark: string;
  purple: string;
  className?: string;
}) {
  return (
    <Tag className={`opx-title ${className}`} data-words>
      {dark && <Words text={dark} tone="dark" />}
      {dark && /--(hero|section)/.test(className) && <br />}
      <Words text={purple} tone="purple" />
    </Tag>
  );
}

/* ───────────────────────── photos ───────────────────────── */

interface PhotoData {
  src: string;
  alt: string;
  focus?: string;
}

const photos = {
  faqIntro: { src: "/assets/opportunities/discussion.jpg", alt: "Students in discussion at a library table", focus: "center 40%" },
  parentsCta: { src: "/assets/opportunities/campus.jpg", alt: "University students walking across a campus", focus: "center 55%" },
  studentsCta: { src: "/assets/opportunities/graduates.jpg", alt: "Graduates in gowns outside a university building", focus: "60% 25%" },
} satisfies Record<string, PhotoData>;

function Photo({ photo, className = "" }: { photo: PhotoData; className?: string }) {
  return (
    <figure className={`opx-photo ${className}`} data-photo>
      <img src={photo.src} alt={photo.alt} loading="lazy" style={{ objectPosition: photo.focus }} />
    </figure>
  );
}

/* ───────────────────────── blocks ───────────────────────── */

const doors: { id: SectionId; label: string; meta: string; icon: string }[] = [
  {
    id: "parents",
    label: "For Parents",
    meta: `${parentsPage.chapters.length} topics`,
    icon: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0-1-5.8M18 14c2.6.5 4 2.5 4 5",
  },
  {
    id: "students",
    label: "For Students",
    meta: `${studentsPage.chapters.length} topics`,
    icon: "M2 9l10-5 10 5-10 5L2 9Zm4 2.5V17c3 2.6 9 2.6 12 0v-5.5M22 9v6",
  },
  {
    id: "faqs",
    label: "FAQs",
    meta: `${faqGroups.reduce((n, g) => n + g.items.length, 0)} questions`,
    icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9.2 9a3 3 0 1 1 4.3 2.7c-1 .5-1.5 1.1-1.5 2.3M12 17.5v.1",
  },
];

function Hero() {
  return (
    <header className="opx-hero" id="opx-overview">
      <div className="opx-sky" aria-hidden="true" data-sky>
        <span className="opx-blob opx-blob--a" />
        <span className="opx-blob opx-blob--b" />
        <span className="opx-ring opx-ring--1" />
        <span className="opx-ring opx-ring--2" />
        <span className="opx-ring opx-ring--3" />
      </div>
      <div className="opx-wrap opx-hero-inner" data-hero-inner>
        <div className="opx-hero-copy">
          <p className="opx-pill" data-reveal>WAEN · Opportunities</p>
          <Title as="h1" className="opx-title--hero" dark="Western Australian" purple="Opportunities" />
          <svg className="opx-swoosh" viewBox="0 0 300 20" aria-hidden="true">
            <path d="M4 14 C70 3 190 3 296 11" pathLength={1} />
          </svg>
          <p className="opx-hero-intro" data-reveal>{parentsPage.intro[1]}</p>
          <nav className="opx-doors" aria-label="Opportunities sections" data-reveal>
            {doors.map((d) => (
              <Link key={d.id} to={`/opportunities/${d.id}/`} className="opx-door">
                <span className="opx-door-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d.icon} /></svg>
                </span>
                <span className="opx-door-go" aria-hidden="true">→</span>
                <span className="opx-door-text">
                  <strong>{d.label}</strong>
                  <small>{d.meta}</small>
                </span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="opx-arches">
          <div className="opx-slot opx-slot--a">
          <div className="opx-arch opx-arch--a" data-arch>
            <img src="/gallery/waen-corridor.webp" alt="Students walking through a bright school corridor" />
          </div>
          </div>
          <div className="opx-slot opx-slot--b">
          <div className="opx-arch opx-arch--b" data-arch>
            <img src="/assets/opportunities/books.jpg" alt="Books on a library table"   />
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}

const icons = {
  school: "M4 21V10l8-6 8 6v11M9 21v-6h6v6M2 21h20",
  book: "M12 6c-2-1.6-5-2-8-1v13c3-1 6-.6 8 1 2-1.6 5-2 8-1V5c-3-1-6-.6-8 1Zm0 0v13",
  cap: "M2 9l10-5 10 5-10 5L2 9Zm4 2.5V17c3 2.6 9 2.6 12 0v-5.5M22 9v6",
  pin: "M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.600 7 12 7 12Zm0-9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20",
  home: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function FlowNode({ id, icon, title, text }: { id: string; icon: keyof typeof icons; title: string; text: string }) {
  return (
    <div className={`opx-node opx-node--${id}`} data-node={id}>
      <span className="opx-node-icon"><Icon name={icon} /></span>
      <span className="opx-node-text">
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </div>
  );
}

function Wires({ id, paths }: { id: string; paths: { d: string; soft?: boolean }[] }) {
  return (
    <div className="opx-wires" data-wires={id} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {paths.map((p) => (
          <Fragment key={p.d}>
            <path d={p.d} className={p.soft ? "opx-wire opx-wire--soft" : "opx-wire"} />
            <path d={p.d} className="opx-wire-flow" />
          </Fragment>
        ))}
      </svg>
    </div>
  );
}

function JourneyMap() {
  return (
    <section className="opx-map" data-map>
      <div className="opx-wrap">
        <div className="opx-center">
          <p className="opx-pill" data-reveal>One journey · Two horizons</p>
          <Title dark="From Year 10" purple="to University" />
        </div>
        <div className="opx-flow">
          <div className="opx-col opx-col--single">
            <FlowNode id="y10" icon="school" title="Year 10" text="Western Australian Year 10 · SSC equivalence through IBCC" />
          </div>
          <Wires id="a" paths={[{ d: "M0 50 C55 50 45 25 100 25" }, { d: "M0 50 C55 50 45 75 100 75", soft: true }]} />
          <div className="opx-col">
            <FlowNode id="wace" icon="book" title="WACE Years 11–12" text="Western Australian senior secondary qualification" />
            <FlowNode id="fsc" icon="book" title="FSc · ICS" text="Pakistani intermediate programmes" />
          </div>
          <Wires id="b" paths={[{ d: "M0 25 L100 25" }, { d: "M0 25 C55 25 45 75 100 75" }]} />
          <div className="opx-col">
            <FlowNode id="pk" icon="pin" title="Pakistan" text="HSSC equivalence → Pakistani universities" />
            <FlowNode id="intl" icon="globe" title="Australia & beyond" text="ATAR → Australian & international universities" />
          </div>
        </div>
        <p className="opx-map-caption">
          Progression is subject to IBCC equivalence, subject requirements and each institution's
          admission criteria.
        </p>
      </div>
    </section>
  );
}

/** Scholarships chapter: the Premier's award, opportunities beyond Australia, and the closing line. */
function Scholarships({ info }: { info: ScholarshipInfo }) {
  const [before, after] = info.award.title.split(info.award.highlight);
  return (
    <>
      <div className="opx-sch">
        <article className="opx-sch-card opx-sch-card--premier" data-reveal>
          <span className="opx-sch-icon opx-sch-icon--gold" aria-hidden="true"><Trophy /></span>
          <div className="opx-sch-body">
            <h3 className="opx-sch-award">
              {before}<strong>{info.award.highlight}</strong>{after}
            </h3>
            <p>{info.award.text}</p>
          </div>
        </article>
        <article className="opx-sch-card opx-sch-card--beyond" data-reveal>
          <span className="opx-sch-icon" aria-hidden="true">
            <Globe2 />
            <i><GraduationCap /></i>
          </span>
          <div className="opx-sch-body">
            <h3>{info.beyond.title}</h3>
            <p>{info.beyond.text}</p>
            <p className="opx-sch-listintro">{info.beyond.listIntro}</p>
            <ul className="opx-sch-list">
              {info.beyond.list.map((item) => (
                <li key={item}><CircleCheck aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
        </article>
        <article className="opx-sch-card" data-reveal>
          <span className="opx-sch-icon" aria-hidden="true">
            <HandCoins />
            <i><BadgeCheck /></i>
          </span>
          <div className="opx-sch-body">
            <h3>{info.rewarding.title}</h3>
            <p>{info.rewarding.text}</p>
          </div>
        </article>
      </div>
      <p className="opx-sch-closing" data-reveal>{info.closing}</p>
      <p className="opx-sch-foot" data-reveal><span>{info.disclaimer}</span></p>
    </>
  );
}
function Chapter({ chapter, audience, index }: { chapter: OppChapter; audience: string; index: number }) {
  const isPathways = chapter.layout === "pathways";
  const [dark, purple] = splitTitle(chapter.title);

  const head = (
    <>
      <p className="opx-eyebrow" data-reveal>
        <span className="opx-eyebrow-num">{chapter.num}</span>
        {chapter.kicker}
      </p>
      <Title className="opx-title--chapter" dark={dark} purple={purple} />
    </>
  );

  return (
    <section
      className={`opx-chapter ${index % 2 === 1 ? "is-flipped" : ""} ${isPathways ? "is-pathways" : ""}`}
      id={`${audience}-${chapter.num}`}
    >
      {chapter.layout === "scholarships" && chapter.scholarships ? (
        <div className="opx-wrap">
          <div className="opx-sch-head">
            {head}
            {chapter.lead.map((p) => (
              <p className="opx-lead" data-reveal key={p}>{p}</p>
            ))}
          </div>
          <Scholarships info={chapter.scholarships} />
        </div>
      ) : isPathways ? (
        <>
          <div className="opx-wrap opx-center">
            {head}
            {chapter.lead.map((p) => (
              <p className="opx-lead" data-reveal key={p}>{p}</p>
            ))}
          </div>
          <div className="opx-hscroll" data-hscroll>
            <div className="opx-hscroll-bar" aria-hidden="true">
              <span className="opx-hscroll-fill" />
            </div>
            <div className="opx-htrack">
              {chapter.items?.map((item, i) => (
                <article className="opx-pathway" key={item.title}>
                  <span className="opx-pathway-num">{String(i + 1).padStart(2, "0")}</span>
                  <p className="opx-pathway-tag">WACE Pathway</p>
                  <PathwayIcon index={i} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
              {chapter.note && (
                <article className="opx-pathway opx-pathway--note">
                  <p className="opx-pathway-tag">Please note</p>
                  <p className="opx-pathway-notetext">{chapter.note}</p>
                </article>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="opx-wrap opx-chapter-body">
          <div className="opx-chapter-copy">
            {head}
            {chapter.lead.map((p) => (
              <p className="opx-lead" data-reveal key={p}>{p}</p>
            ))}
            {chapter.itemsIntro && (
              <p className="opx-items-intro" data-reveal>{chapter.itemsIntro}</p>
            )}
            {chapter.items && (
              <div className={chapter.layout === "grid" ? "opx-grid" : "opx-list"}>
                {chapter.items.map((item, i) => (
                  <article className="opx-tile" data-reveal key={item.title}>
                    <span className="opx-tile-index">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {chapter.note && <p className="opx-note" data-reveal>{chapter.note}</p>}
          </div>
          {chapter.visual && <OpportunityVisual id={chapter.visual} />}
        </div>
      )}
    </section>
  );
}

function Cta({ cta, photo }: { cta: OppCta; photo?: PhotoData }) {
  const [dark, purple] = splitTitle(cta.title);
  return (
    <section className={`opx-cta ${photo ? "has-photo" : ""}`} data-cta>
      <div className="opx-cta-bg" aria-hidden="true" />
      <div className="opx-wrap opx-cta-body">
        <div className={photo ? "opx-cta-copy" : "opx-center"}>
          <Title className="opx-title--light opx-title--cta" dark={dark} purple={purple} />
          <p className="opx-cta-text" data-reveal>{cta.text}</p>
          <div className="opx-cta-links" data-reveal>
            {cta.links.map((link, i) => (
              <Link
                key={link.label}
                to={link.href}
                className={`opx-btn ${i === 0 ? "opx-btn--solid" : "opx-btn--ghost"}`}
              >
                {link.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
        {photo && <Photo photo={photo} className="opx-photo--cta" />}
      </div>
    </section>
  );
}

const studentSteps = [
  { key: "subjects", title: "Your Subjects", text: "Build your academic interests." },
  { key: "qualification", title: "Your Qualification", text: "Senior secondary results matter." },
  { key: "future", title: "Your Future", text: "Pakistan, Australia or another country." },
];

function StepArt({ step }: { step: string }) {
  return (
    <svg className="opx-art" viewBox="0 0 220 160" aria-hidden="true">
      {step === "subjects" && (
        <>
          <ellipse cx="110" cy="142" rx="78" ry="8" className="a-shadow" />
          <g className="a-book a-book--1"><rect x="48" y="112" width="124" height="24" rx="6" fill="#8f6cc4" /><rect x="62" y="122" width="52" height="4" rx="2" className="a-ink" /></g>
          <g className="a-book a-book--2"><rect x="58" y="86" width="112" height="24" rx="6" fill="#e8bf77" /><rect x="72" y="96" width="40" height="4" rx="2" className="a-ink" /></g>
          <g className="a-book a-book--3"><rect x="44" y="60" width="118" height="24" rx="6" fill="#c9aef0" /><rect x="58" y="70" width="58" height="4" rx="2" fill="#7a55ad" /></g>
          <g className="a-open">
            <path d="M110 14 C96 2 74 2 62 8 V38 C76 32 96 33 110 42 C124 33 144 32 158 38 V8 C146 2 124 2 110 14 Z" fill="#f1e9fd" stroke="#5b3490" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M110 14 V42 M72 16 C84 14 94 16 102 21 M72 26 C84 24 94 26 102 31 M148 16 C136 14 126 16 118 21 M148 26 C136 24 126 26 118 31" className="a-page" />
          </g>
        </>
      )}
      {step === "qualification" && (
        <>
          <ellipse cx="110" cy="148" rx="78" ry="8" className="a-shadow" />
          <g className="a-paper">
            <rect x="46" y="12" width="128" height="116" rx="12" fill="#fff" stroke="#c9aef0" strokeWidth="2" />
            <rect x="55" y="21" width="110" height="98" rx="7" fill="none" stroke="#e8bf77" strokeWidth="2" />
            <path d="M80 44 H140" pathLength={1} className="a-line a-line--1" />
            <path d="M70 64 H150" pathLength={1} className="a-line a-line--2" />
            <path d="M70 82 H122" pathLength={1} className="a-line a-line--3" />
          </g>
          <g className="a-seal">
            <path d="M144 112 l-10 36 15 -9 13 9 -5 -36z" fill="#e8bf77" />
            <circle cx="150" cy="108" r="24" fill="#6d45a6" />
            <circle cx="150" cy="108" r="19" className="a-sealring" />
            <path d="M140 108 l7 7 13 -14" pathLength={1} className="a-tick" />
          </g>
        </>
      )}
      {step === "future" && (
        <>
          <path d="M22 142 C60 82 160 82 198 142" className="a-arc" />
          <circle cx="22" cy="142" r="8" className="a-stop" />
          <circle cx="110" cy="97" r="8" className="a-stop" />
          <circle cx="198" cy="142" r="8" className="a-stop" />
          <circle r="6" fill="#e8bf77">
            <animateMotion dur="3s" repeatCount="indefinite" path="M22 142 C60 82 160 82 198 142" />
          </circle>
          <g className="a-capfly">
            <path d="M62 36 L110 16 L158 36 L110 56 Z" fill="#4c2a7f" />
            <path d="M82 46 V64 C96 76 124 76 138 64 V46 L110 58 Z" fill="#8f6cc4" />
            <path d="M158 36 V60" stroke="#e8bf77" strokeWidth="4" strokeLinecap="round" />
            <circle cx="158" cy="64" r="6" fill="#e8bf77" />
          </g>
          {[[36, 38], [190, 20], [184, 82], [34, 90]].map(([x, y], i) => (
            <path key={x} d={`M${x} ${y - 8}l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z`} className="a-star" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </>
      )}
    </svg>
  );
}

function StudentsIntro({ page, dark, purple }: { page: OppAudiencePage; dark: string; purple: string }) {
  return (
    <div className="opx-intro opx-intro--steps">
      <div className="opx-wrap opx-center">
        <p className="opx-pill" data-reveal>{page.eyebrow}</p>
        <Title className="opx-title--section" dark={dark} purple={purple} />
        <div className="opx-night-copy">
          {page.intro.map((p) => (
            <p data-reveal key={p}>{p}</p>
          ))}
        </div>
      </div>
      <div className="opx-wrap opx-steps" data-visual>
        <div className="opx-steps-line" aria-hidden="true"><span className="v-bar" /></div>
        {studentSteps.map((s, i) => (
          <article className="opx-step v-pop" key={s.key}>
            <span className="opx-step-num">{i + 1}</span>
<StepArt step={s.key} />
<h3>Your <span>{s.title.slice(5)}</span></h3>
<p>{s.text}</p>         
          </article>
        ))}
      </div>
    </div>
  );
}

function Audience({ page, ctaPhoto }: { page: OppAudiencePage; ctaPhoto: PhotoData }) {
  // the first half of the headline lines is dark, the rest purple
  const cut = Math.floor(page.titleLines.length / 2);
  const dark = page.titleLines.slice(0, Math.max(1, cut)).join(" ");
  const purple = page.titleLines.slice(Math.max(1, cut)).join(" ");
  return (
    <div id={`opx-${page.id}`} className="opx-audience">
      {page.id === "students" ? (
        <StudentsIntro page={page} dark={dark} purple={purple} />
      ) : (
        <div className="opx-intro opx-intro--soft">
          <div className="opx-wrap opx-center">
            <p className="opx-pill" data-reveal>{page.eyebrow}</p>
            <Title className="opx-title--section" dark={dark} purple={purple} />
          </div>
          <div className="opx-wrap">
            <div className="opx-route" data-reveal aria-hidden="true">
              <span className="opx-route-end"><i><Icon name="home" /></i>Home</span>
              <span className="opx-route-line"><b /></span>
              <span className="opx-route-end"><i><Icon name="globe" /></i>Abroad</span>
            </div>
            <div className="opx-softcards">
              {page.intro.map((p, i) => (
                <article className="opx-softcard" data-reveal key={p}>
                  <span className="opx-node-icon"><Icon name={i ? "cap" : "book"} /></span>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
      {page.chapters.map((chapter, i) => (
        <Chapter chapter={chapter} audience={page.id} index={i} key={chapter.num} />
      ))}
      <Cta cta={page.cta} photo={ctaPhoto} />
    </div>
  );
}

function Faqs() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(["Q1"]));
  const toggle = (key: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
    window.setTimeout(() => ScrollTrigger.refresh(), 520);
  };

  // Questions are numbered Q1…Qn straight through all groups.
  const firstIndex = faqGroups.map((_, gi) =>
    faqGroups.slice(0, gi).reduce((n, g) => n + g.items.length, 0),
  );

  return (
    <div id="opx-faqs" className="opx-audience">
      <div className="opx-intro">
        <div className="opx-wrap opx-center">
          <p className="opx-pill" data-reveal>{faqIntro.eyebrow}</p>
          <Title
            className="opx-title--section"
            dark={faqIntro.titleLines.slice(0, 2).join(" ")}
            purple={faqIntro.titleLines.slice(2).join(" ")}
          />
          <p className="opx-intro-text" data-reveal>{faqIntro.intro}</p>
        </div>
        <div className="opx-wrap">
          <Photo photo={photos.faqIntro} className="opx-photo--wide" />
        </div>
      </div>

      {faqGroups.map((group, gi) => {
        const [dark, purple] = splitTitle(group.title);
        return (
          <section className="opx-faq-group" key={group.num}>
            <div className="opx-wrap opx-faq-grid">
              <div className="opx-faq-side">
                <div className="opx-qmark" data-reveal aria-hidden="true">
                  <span>?</span>
                  <b>{group.num}</b>
                </div>
                <Title className="opx-title--faq" dark={dark} purple={purple} />
              </div>
              <div>
                {group.items.map((item, ii) => {
                  const key = `Q${firstIndex[gi] + ii + 1}`;
                  const isOpen = open.has(key);
                  return (
                    <div className={`opx-faq ${isOpen ? "is-open" : ""}`} data-reveal key={key}>
                      <button
                        type="button"
                        className="opx-faq-q"
                        id={`faq-q-${key}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${key}`}
                        onClick={() => toggle(key)}
                      >
                        <span className="opx-faq-n">{key}</span>
                        <span className="opx-faq-text">{item.q}</span>
                        <span className="opx-faq-icon" aria-hidden="true" />
                      </button>
                      <div className="opx-faq-a" id={`faq-a-${key}`} role="region" aria-labelledby={`faq-q-${key}`}>
                        <div><p>{item.a}</p></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <Cta cta={faqCta} />
    </div>
  );
}

/* ───────────────────────── animations ───────────────────────── */

function setupAnimations(root: HTMLElement, mm: gsap.MatchMedia) {
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    // journey map: pinned, cards appear and the connectors open from left to right
    const map = root.querySelector<HTMLElement>("[data-map]");
    if (map) {
      const node = (id: string) => map.querySelector(`[data-node="${id}"]`);
      const wires = (id: string) => map.querySelector(`[data-wires="${id}"]`);
      const show = { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.7)" };
      const open = { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.6, ease: "none" };
      gsap.set(map.querySelectorAll("[data-node]"), { autoAlpha: 0, y: 26, scale: 0.9 });
      gsap.set(map.querySelectorAll("[data-wires]"), { clipPath: "inset(-10% 100% -10% 0%)" });
      gsap.set(map.querySelector(".opx-map-caption"), { autoAlpha: 0, y: 14 });
      gsap
        .timeline({
          scrollTrigger: { trigger: map, start: "top top", end: "+=140%", pin: true, scrub: 0.8, refreshPriority: 3 },
        })
        .to(node("y10"), show)
        .to(wires("a"), open)
        .to([node("wace"), node("fsc")], { ...show, stagger: 0.1 })
        .to(wires("b"), open)
        .to([node("pk"), node("intl")], { ...show, stagger: 0.1 })
        .to(map.querySelector(".opx-map-caption"), { autoAlpha: 1, y: 0, duration: 0.2 })
        .to({}, { duration: 0.3 });
    }
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // WACE pathways: horizontal scroll (desktop and phone)
    const hs = root.querySelector<HTMLElement>("[data-hscroll]");
    const track = hs?.querySelector<HTMLElement>(".opx-htrack");
    if (hs && track) {
      const distance = () => Math.max(0, track.scrollWidth - hs.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hs,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.8,
          refreshPriority: 2,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0).fromTo(
        hs.querySelector(".opx-hscroll-fill"),
        { scaleX: 0 },
        { scaleX: 1, ease: "none" },
        0,
      );
      gsap.utils.toArray<HTMLElement>(".opx-pathway", track).forEach((card, i) => {
        tl.fromTo(card, { rotate: 2.5, y: 30 }, { rotate: 0, y: 0, ease: "none", duration: 0.25 }, i * 0.12);
      });
    }
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // hero pictures rise and open once, then drift apart gently while scrolling
    const arches = gsap.utils.toArray<HTMLElement>("[data-arch]", root);
    gsap.fromTo(
      arches,
      { autoAlpha: 0, clipPath: "inset(100% 0% 0% 0%)" },
      { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath", duration: 1.4, stagger: 0.22, delay: 0.15, ease: "waen-flow" },
    );
    arches.forEach((arch, i) => {
      gsap.fromTo(
        arch.querySelector("img"),
        { scale: 1.25 },
        { scale: 1.06, yPercent: i ? -3 : 3, ease: "none", scrollTrigger: { trigger: "#opx-overview", start: "top top", end: "bottom top", scrub: true } },
      );
    });

    const sky = root.querySelector("[data-sky]");
    const heroScroll = { trigger: "#opx-overview", start: "top top", end: "bottom top", scrub: true };
    gsap.to(sky, { yPercent: 25, scale: 1.15, ease: "none", scrollTrigger: heroScroll });
    if (window.innerWidth > 900) gsap.to(root.querySelector("[data-hero-inner]"), { yPercent: -8, autoAlpha: 0.2, ease: "none", scrollTrigger: heroScroll });

    const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
    gsap.set(reveals, { y: 40, autoAlpha: 0 });
    ScrollTrigger.batch(reveals, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "waen-flow", overwrite: true }),
    });

    gsap.utils.toArray<HTMLElement>("[data-words]", root).forEach((el) => {
      gsap.from(el.querySelectorAll(".opx-w"), {
        y: 55,
        autoAlpha: 0,
        rotateX: -70,
        duration: 0.9,
        stagger: 0.07,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-visual]", root).forEach((visual) => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: visual, start: "top 85%", end: "center 52%", scrub: 0.6 },
      });
      const draws = visual.querySelectorAll(".v-draw");
      const pops = visual.querySelectorAll(".v-pop");
      const bars = visual.querySelectorAll(".v-bar");
      const flows = visual.querySelectorAll(".v-flow");
      const needle = visual.querySelector(".v-needle");
      if (draws.length) {
        tl.fromTo(draws, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.12, ease: "none" }, 0);
      }
      if (pops.length) {
        tl.fromTo(pops, { scale: 0.4, autoAlpha: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.5, stagger: 0.12, ease: "back.out(1.7)" }, 0.1);
      }
      if (bars.length) {
        tl.fromTo(bars, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.9, stagger: 0.2 }, 0.4);
      }
      if (needle) {
        tl.fromTo(needle, { rotation: -88, svgOrigin: "240 270" }, { rotation: 52, svgOrigin: "240 270", duration: 1.2 }, 0);
      }
      if (flows.length) tl.fromTo(flows, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, ">-0.2");
    });

    // photos open like a window while the picture settles inside its frame
    gsap.utils.toArray<HTMLElement>("[data-photo]", root).forEach((frame) => {
      const trigger = { trigger: frame, start: "top 92%", end: "top 40%", scrub: 0.6 };
      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 12% 14% 12% round 80px)" },
        { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: trigger },
      );
      gsap.fromTo(
        frame.querySelector("img"),
        { scale: 1.22, yPercent: -4 },
        { scale: 1.04, yPercent: 0, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-cta]", root).forEach((cta) => {
      gsap.fromTo(
        cta.querySelector(".opx-cta-bg"),
        { clipPath: "inset(10% 6% 10% 6% round 56px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: cta, start: "top 95%", end: "top 35%", scrub: 0.6 },
        },
      );
    });
  });
}

/* ───────────────────────── page ───────────────────────── */

export default function OpportunitiesScrollPage() {
  const location = useLocation();
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      setupAnimations(root, mm);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope },
  );

  // /opportunities/parents/ etc. open the same page, scrolled to that section
  useEffect(() => {
    const id = sectionFromPath(location.pathname);
    let timer = 0;
    const go = () => {
      timer = window.setTimeout(() => {
        ScrollTrigger.clearScrollMemory();
        ScrollTrigger.refresh();
        const el = document.getElementById(`opx-${id}`);
        const top = id === "overview" || !el ? 0 : el.getBoundingClientRect().top + window.scrollY - 40;
        window.scrollTo({ top, behavior: "instant" });
        ScrollTrigger.update();
      }, 350);
    };
    // pins and fonts must be in place before measuring where a section starts
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      window.clearTimeout(timer);
    };
  }, [location.key, location.pathname]);

  return (
    <div className="opx-root" id="main-content" ref={scope}>
      <Hero />
      <JourneyMap />
      <Audience page={parentsPage} ctaPhoto={photos.parentsCta} />
      <Audience page={studentsPage} ctaPhoto={photos.studentsCta} />
      <Faqs />

    </div>
  );
}
