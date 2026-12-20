import {
  type FormEvent,
  type PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  contact,
  pageBySlug,
  type PageRecord,
  services,
  curriculumStages,
} from "../../models/content";
import { gsap, useGSAP } from "../../controllers/motion";
import { useSound } from "./Systems";
import CinematicTeamPage from "../pages/team/CinematicTeamPage";
import WaenFooter from "./WaenFooter";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

const pageFilms: Record<string, string> = {
  "what-is-waen": "/assets/hero-classroom.webp",
  "what-is-scsa": "/assets/scsa-section.jpg",
  kindergarten: "/assets/au-kids-kindergarten.webp",
  "k-10": "/assets/au-kids-classroom.webp",
  wace: "/assets/slide-wace-students.webp",
  wam: "/assets/career-workshop.webp",
  "future-study": "/assets/career-campus.webp",
  "curriculum-support": "/assets/service-curriculum.webp",
  "language-learning": "/assets/service-language.webp",
  "educational-partnerships": "/assets/service-partnerships.webp",
  "cultural-exchange": "/assets/service-culture.webp",
  support: "/assets/network-schools.png",
  "our-team": "/assets/atmosphere-hall.webp",
};

const pathStars = [
  { side: "left", x: "3.2%", y: "4%" },
  { side: "right", x: "3.8%", y: "6%" },
  { side: "left", x: "6.5%", y: "11%" },
  { side: "right", x: "5%", y: "13%" },
  { side: "left", x: "2.8%", y: "19%" },
  { side: "right", x: "7%", y: "21%" },
  { side: "left", x: "5.4%", y: "28%" },
  { side: "right", x: "3.4%", y: "30%" },
  { side: "left", x: "3%", y: "37%" },
  { side: "right", x: "6.2%", y: "39%" },
  { side: "left", x: "7%", y: "46%" },
  { side: "right", x: "2.6%", y: "48%" },
  { side: "left", x: "3.6%", y: "55%" },
  { side: "right", x: "5.8%", y: "58%" },
  { side: "left", x: "6%", y: "66%" },
  { side: "right", x: "3.2%", y: "68%" },
  { side: "left", x: "2.5%", y: "75%" },
  { side: "right", x: "6.6%", y: "78%" },
  { side: "left", x: "5%", y: "85%" },
  { side: "right", x: "4%", y: "87%" },
  { side: "left", x: "3.4%", y: "93%" },
  { side: "right", x: "5.4%", y: "95%" },
];

function PageHero({ page }: { page: PageRecord }) {
  const film =
    pageFilms[page.slug] ??
    page.sections.find((section) => section.image)?.image ??
    "/assets/atmosphere-study.webp";

  return (
    <header className="royal-page-hero page-hero">
      <div className="royal-page-film" aria-hidden="true">
        <img src={film} alt="" />
      </div>
      <div className="page-hero-copy">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{page.shortTitle}</span>
        </nav>
        <p className="royal-kicker">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </div>
    </header>
  );
}

function PageCta({ title }: { title: string }) {
  return (
    <section className="page-cta is-float">
      <div>
        <p className="eyebrow">Continue</p>
        <h2>Ask about {title}</h2>
        <p>
          A short message is enough to start a conversation with WAEN in
          Gujranwala, Lahore or Islamabad.
        </p>
      </div>
      <div className="page-cta-actions">
        <Link className="royal-btn" to="/contact-us/">
          Enquire now
        </Link>
        <Link className="royal-btn royal-btn--ghost" to="/eoi-form/">
          School EOI
        </Link>
      </div>
    </section>
  );
}

function PreparedMessage({
  onReset,
  email = contact.email,
}: {
  onReset: () => void;
  email?: string;
}) {
  return (
    <div className="prepared-message" role="status">
      <svg viewBox="0 0 420 160" aria-hidden="true">
        <path d="M5 127C90 17 136 152 222 65S345 20 415 34" />
        <circle cx="415" cy="34" r="8" />
      </svg>
      <p className="eyebrow">Your next step is ready</p>
      <h3>Review and send in your email app.</h3>
      <p>
        This static rebuild does not claim a server submission it cannot
        verify. Your device should have opened a prepared message to{" "}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <button type="button" onClick={onReset} data-cursor="OPEN">
        Prepare another message
      </button>
    </div>
  );
}

function openPreparedEmail(
  subject: string,
  fields: Record<string, FormDataEntryValue>,
) {
  const body = Object.entries(fields)
    .map(([label, value]) => `${label}:\n${String(value).trim() || "—"}`)
    .join("\n\n");
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

function ServiceEnquiry({ service }: { service: string }) {
  const [prepared, setPrepared] = useState(false);
  const { playUi } = useSound();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openPreparedEmail(`WAEN ${service} enquiry`, {
      "First name": data.get("firstName") ?? "",
      "Last name": data.get("lastName") ?? "",
      "Phone number": data.get("phone") ?? "",
      Country: data.get("country") ?? "",
      City: data.get("city") ?? "",
      Message: data.get("message") ?? "",
    });
    setPrepared(true);
    playUi("success");
  };

  return (
    <section className="service-enquiry section-pad" aria-labelledby="enquire-title">
      <div>
        <p className="royal-kicker">Continue the conversation</p>
        <h2 id="enquire-title">Ask about {service.toLowerCase()}.</h2>
        <p>
          Share a little context and your email app will prepare a message for
          WAEN. No information is stored by this website.
        </p>
      </div>
      {prepared ? (
        <PreparedMessage onReset={() => setPrepared(false)} />
      ) : (
        <form className="editorial-form" onSubmit={submit}>
          <label>
            <span>First name</span>
            <input name="firstName" autoComplete="given-name" required />
          </label>
          <label>
            <span>Last name</span>
            <input name="lastName" autoComplete="family-name" required />
          </label>
          <label>
            <span>Phone number</span>
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label>
            <span>Country</span>
            <input name="country" autoComplete="country-name" required />
          </label>
          <label>
            <span>City</span>
            <input name="city" autoComplete="address-level2" required />
          </label>
          <label className="form-wide">
            <span>Message</span>
            <textarea name="message" rows={4} required />
          </label>
          <button
            className="form-submit"
            type="submit"
            data-cursor="ENTER"
            data-magnetic
          >
            Prepare enquiry <ArrowIcon />
          </button>
        </form>
      )}
    </section>
  );
}

function RelatedPages({ paths }: { paths: string[] }) {
  const related = paths
    .map((path) => pageBySlug[path.replaceAll("/", "")])
    .filter(Boolean);

  return (
    <section className="related-pages section-pad" aria-labelledby="related-title">
      <p className="royal-kicker">Related</p>
      <h2 id="related-title">Continue exploring</h2>
      <div className="related-grid">
        {related.map((page, index) => (
          <Link
            to={`/${page.slug}/`}
            key={page.slug}
            className="related-card is-float"
            data-cursor="OPEN"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{page.eyebrow}</p>
            <h3>{page.shortTitle}</h3>
            <ArrowIcon />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ContentPage({ page }: { page: PageRecord }) {
  const pageRef = useRef<HTMLElement | null>(null);
  const isService = services.find((service) =>
    service.href.includes(page.slug),
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".page-hero-copy > *",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.9,
          delay: 0.25,
          ease: "waen-flow",
        },
      );
      gsap.fromTo(
        ".page-hero-line path",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.6,
          delay: 0.2,
          ease: "waen-flow",
        },
      );

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".content-block").forEach((block) => {
          gsap.fromTo(
            block.querySelectorAll(".content-block-copy > *"),
            { opacity: 0, y: 34 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.07,
              duration: 0.85,
              ease: "waen-flow",
              scrollTrigger: {
                trigger: block,
                start: "top 74%",
                once: true,
              },
            },
          );
        });
      });
      return () => media.revert();
    },
    { scope: pageRef },
  );

  return (
    <main id="main-content" className="royal-page" ref={pageRef}>
      <PageHero page={page} />

      <div className="content-story">
        {page.sections.map((section, index) => (
          <section
            className={`content-block ${
              section.image ? "content-block--image" : ""
            } ${index % 2 ? "content-block--reverse" : ""}`}
            key={`${page.slug}-${section.title}`}
          >
            <div className="content-block-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="content-block-copy">
              {section.kicker && <p className="eyebrow">{section.kicker}</p>}
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.note && (
                <aside className="source-note">
                  <span>Current-information note</span>
                  <p>{section.note}</p>
                </aside>
              )}
            </div>
            {section.image && (
              <figure className="content-block-image is-float" data-cursor="VIEW">
                <img
                  src={section.image}
                  alt={section.imageAlt ?? ""}
                  loading="lazy"
                />
                <figcaption>
                  {String(index + 1).padStart(2, "0")} · {page.shortTitle}
                </figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      {page.slug === 'k-10' && (
        <section className="story-path" id="curriculum">
          <style>
            {`
              .story-path { background: #ffffff !important; padding: 120px 0; }
              .story-path-head h2 { color: #1e293b !important; }
              .story-path-head .royal-kicker { color: #624890 !important; }
              .story-path-card { background: #ffffff !important; border: 1px solid #e2e8f0 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.05) !important; color: #475569 !important; }
              .story-path-card h3 { color: #1e293b !important; }
              .story-path-card b { color: #624890 !important; }
              .story-path-card strong { color: #64748b !important; }
              .story-path-node { background: #ffffff !important; color: #1e293b !important; border-color: #cbd5e1 !important; }
              .story-path-line { border-color: #e2e8f0 !important; }
              .story-path-branch { border-color: #e2e8f0 !important; }
              .story-path-dust i { background: #cbd5e1 !important; }
              .story-path-sky svg { fill: #cbd5e1 !important; opacity: 0.5; }
              .story-path-serpent path { stroke: #e2e8f0 !important; }
              .story-path-aura { display: none !important; }
            `}
          </style>
          <i className="story-path-aura" aria-hidden="true" />
          <div className="story-path-dust" aria-hidden="true">
            {pathStars.map((star, index) => (
              <i
                key={`${star.side}-${star.y}`}
                className={index % 4 === 0 ? "is-spark" : undefined}
                style={
                  star.side === "left"
                    ? { left: star.x, top: star.y }
                    : { right: star.x, top: star.y }
                }
              />
            ))}
          </div>
          <div className="story-path-sky" aria-hidden="true">
            <span className="story-path-glyph is-book">
              <svg viewBox="0 0 24 24">
                <path d="M4 5.5h7.2A3.3 3.3 0 0 1 14.5 8.8V20H7.2A3.2 3.2 0 0 0 4 23.2V5.5Z" />
                <path d="M20 5.5h-7.2A3.3 3.3 0 0 0 9.5 8.8V20h7.3A3.2 3.2 0 0 1 20 23.2V5.5Z" />
              </svg>
            </span>
            <span className="story-path-glyph is-star">
              <svg viewBox="0 0 24 24">
                <path d="M12 3.2 14.4 9h6.3l-5.1 3.8 1.9 6.1L12 15.7 6.5 18.9l1.9-6.1L3.3 9h6.3Z" />
              </svg>
            </span>
            <span className="story-path-glyph is-globe">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.2" />
                <path d="M3.8 12h16.4M12 3.8c2.6 2.7 2.6 13.7 0 16.4M12 3.8c-2.6 2.7-2.6 13.7 0 16.4" />
              </svg>
            </span>
            <span className="story-path-glyph is-compass">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.2" />
                <path d="M12 5.2v2.4M12 16.4v2.4M5.2 12h2.4M16.4 12h2.4M12 7.6 14.8 16 12 13.4 9.2 16Z" />
              </svg>
            </span>
            <span className="story-path-glyph is-lamp">
              <svg viewBox="0 0 24 24">
                <path d="M8 10.2a4 4 0 1 1 8 0c0 2.1-1.6 3.2-2.1 4.2h-3.8C9.6 13.4 8 12.3 8 10.2Z" />
                <path d="M10.2 16.4h3.6V18a1.8 1.8 0 0 1-3.6 0Z" />
              </svg>
            </span>
          </div>
          <div className="story-path-head">
            <p className="royal-kicker">Curriculum pathway</p>
            <h2>From first years to further study</h2>
          </div>
          <div className="story-path-rail">
            <svg className="story-path-serpent" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M50 0 C 34 10, 34 18, 50 26 C 66 34, 66 42, 50 50 C 34 58, 34 66, 50 74 C 66 82, 66 90, 50 100" />
            </svg>
            <i className="story-path-line" aria-hidden="true" />
            <i className="story-path-bead" aria-hidden="true" />
            {curriculumStages.map((stage, index) => (
              <Link
                className={`story-path-stop ${index % 2 === 0 ? "is-left" : "is-right"}`}
                to={stage.href}
                key={stage.id}
                style={{ ["--stop-colour" as string]: stage.colour }}
                aria-label={`${stage.years} ${stage.label}. ${stage.title}`}
              >
                <i className="story-path-branch" aria-hidden="true" />
                <span className="story-path-node">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <article className="story-path-card">
                  <div className="story-path-media">
                    <img src={stage.image} alt="" />
                  </div>
                  <div className="story-path-copy" data-years={stage.years}>
                    <b>{stage.years}</b>
                    <strong>{stage.label}</strong>
                    <h3>{stage.title}</h3>
                    <p>{stage.summary}</p>
                    <em>Open pathway</em>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      {isService && <ServiceEnquiry service={page.shortTitle} />}
      {page.related && <RelatedPages paths={page.related} />}
      <PageCta title={page.shortTitle} />
    </main>
  );
}

export function TeamPage() {
  return (
    <main id="main-content" className="royal-page ct-page-main">
      <CinematicTeamPage />
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main id="main-content" className="not-found royal-page">
      <span>404</span>
      <h1>
        This path has
        <br />
        <em>left the map.</em>
      </h1>
      <p>Return to the WAEN home page to find the pathway you need.</p>
      <Link to="/" data-cursor="OPEN" data-magnetic>
        Return home <ArrowIcon />
      </Link>
    </main>
  );
}

export function SiteFooter({ children }: PropsWithChildren) {
  if (children) {
    return <>{children}</>;
  }
  return <WaenFooter />;
}

export function Metadata({
  page,
  title,
  description,
  canonical: canonicalUrl,
}: {
  page?: PageRecord;
  title?: string;
  description?: string;
  canonical?: string;
}) {
  useEffect(() => {
    const pageTitle =
      title ??
      (page
        ? `${page.shortTitle} · WAEN`
        : "WAEN — The Living Learning World");
    const pageDescription =
      description ??
      page?.description ??
      "Western Australian curriculum pathways, educator support and international learning connections.";
    document.title = pageTitle;

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = pageDescription;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href =
      canonicalUrl ?? page?.sourceUrl ?? "https://waen.com.au/";
  }, [canonicalUrl, description, page, title]);

  return null;
}
