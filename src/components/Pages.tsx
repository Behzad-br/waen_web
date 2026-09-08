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
  nav,
  pageBySlug,
  type PageRecord,
  services,
  team,
} from "../data/content";
import { gsap, useGSAP } from "../lib/motion";
import { useSound } from "./Systems";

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
  kindergarten: "/assets/au-kids-kindergarten.png",
  "k-10": "/assets/au-kids-classroom.png",
  wace: "/assets/slide-wace-students.png",
  wam: "/assets/career-workshop.png",
  "future-study": "/assets/career-campus.png",
  "curriculum-support": "/assets/service-curriculum.webp",
  "language-learning": "/assets/service-language.webp",
  "educational-partnerships": "/assets/service-partnerships.webp",
  "cultural-exchange": "/assets/service-culture.webp",
  support: "/assets/network-schools.png",
  "our-team": "/assets/atmosphere-hall.png",
};

function PageHero({ page }: { page: PageRecord }) {
  const film =
    pageFilms[page.slug] ??
    page.sections.find((section) => section.image)?.image ??
    "/assets/atmosphere-study.png";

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

      {isService && <ServiceEnquiry service={page.shortTitle} />}
      {page.related && <RelatedPages paths={page.related} />}
      <PageCta title={page.shortTitle} />
    </main>
  );
}

export function TeamPage() {
  const page = pageBySlug["our-team"];
  const pageRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".team-profile",
        { opacity: 0 },
        {
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          delay: 0.2,
          ease: "waen-flow",
        },
      );
    },
    { scope: pageRef },
  );

  return (
    <main id="main-content" className="royal-page" ref={pageRef}>
      <PageHero page={page} />
      <section className="team-page section-pad" aria-label="WAEN leadership">
        {team.map((person, index) => (
          <article className="team-profile is-float" key={person.name} data-cursor="VIEW">
            <div className="team-profile-image">
              <img src={person.image} alt={person.name} />
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div>
              <p className="eyebrow">{person.role}</p>
              <h2>{person.name}</h2>
              <p>{person.bio}</p>
              <a href={`mailto:${contact.email}`} data-cursor="OPEN">
                Contact through WAEN <ArrowIcon />
              </a>
            </div>
          </article>
        ))}
      </section>
      {page.related && <RelatedPages paths={page.related} />}
      <PageCta title="the leadership team" />
    </main>
  );
}

function ContactLearner() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    (_context, contextSafe) => {
      if (!contextSafe || !stageRef.current) return;
      if (
        !window.matchMedia("(pointer: fine)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const follow = contextSafe((event: PointerEvent) => {
        const stage = stageRef.current;
        if (!stage) return;
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        gsap.to(".contact-pupil", {
          x: gsap.utils.clamp(-5.5, 5.5, x * 11),
          y: gsap.utils.clamp(-3.2, 3.6, y * 8),
          duration: 0.55,
          ease: "power2.out",
          overwrite: true,
        });
        gsap.to(".contact-mark", {
          x: x * 10,
          y: y * 8,
          rotate: x * 8,
          duration: 1.1,
          ease: "power2.out",
          stagger: 0.04,
          overwrite: true,
        });
        gsap.to(".contact-book", {
          rotate: x * 4,
          y: y * 4,
          duration: 1.2,
          ease: "power2.out",
          overwrite: true,
        });
      });

      window.addEventListener("pointermove", follow, { passive: true });
      return () => window.removeEventListener("pointermove", follow);
    },
    { scope: stageRef },
  );

  return (
    <div
      className="contact-learner"
      ref={stageRef}
      aria-hidden="true"
      data-cursor="EXPLORE"
    >
      <span className="contact-mark contact-mark--a">A</span>
      <span className="contact-mark contact-mark--q">?</span>
      <span className="contact-mark contact-mark--two">2</span>
      <svg className="contact-learner-art" viewBox="0 0 360 420">
        <ellipse className="contact-glow" cx="180" cy="396" rx="98" ry="14" />
        <path
          className="contact-body"
          d="M108 392c6-72 28-108 72-108s66 36 72 108"
        />
        <path
          className="contact-sleeve"
          d="M108 318c-28 8-46 38-48 74h48M252 318c28 8 46 38 48 74h-48"
        />
        <circle className="contact-collar" cx="180" cy="278" r="22" />
        <circle className="contact-ear contact-ear--left" cx="98" cy="176" r="16" />
        <circle className="contact-ear contact-ear--right" cx="262" cy="176" r="16" />
        <circle className="contact-face" cx="180" cy="172" r="82" />
        <path
          className="contact-hair"
          d="M100 168c8-86 52-122 80-122s72 36 80 122c-16-40-44-58-80-58s-64 18-80 58z"
        />
        <path
          className="contact-fringe"
          d="M112 148c18-28 40-34 68-34s50 6 68 34c-22-10-44-16-68-16s-46 6-68 16z"
        />
        <circle className="contact-cheek" cx="124" cy="196" r="12" />
        <circle className="contact-cheek" cx="236" cy="196" r="12" />
        <g className="contact-eye contact-eye--left">
          <ellipse cx="150" cy="168" rx="17" ry="13" />
          <circle className="contact-pupil" cx="150" cy="170" r="6.2" />
          <circle className="contact-glint" cx="147" cy="167" r="2" />
        </g>
        <g className="contact-eye contact-eye--right">
          <ellipse cx="210" cy="168" rx="17" ry="13" />
          <circle className="contact-pupil" cx="210" cy="170" r="6.2" />
          <circle className="contact-glint" cx="207" cy="167" r="2" />
        </g>
        <path className="contact-brow" d="M134 148c8-6 20-6 28 0M198 148c8-6 20-6 28 0" />
        <path className="contact-smile" d="M162 206c8 14 28 14 36 0" />
        <g className="contact-book">
          <rect x="122" y="292" width="116" height="72" rx="10" />
          <path d="M180 292v72" />
          <path d="M136 312h32M136 328h24M196 312h32M196 328h20" />
        </g>
      </svg>
      <p>A curious learner is listening.</p>
    </div>
  );
}

export function ContactPage() {
  const [prepared, setPrepared] = useState(false);
  const { playUi } = useSound();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openPreparedEmail("WAEN website enquiry", {
      "Full name": data.get("fullName") ?? "",
      "Email address": data.get("email") ?? "",
      "Phone number": data.get("phone") ?? "",
      Message: data.get("message") ?? "",
    });
    setPrepared(true);
    playUi("success");
  };

  return (
    <main id="main-content" className="royal-page">
      <header className="contact-hero">
        <div className="royal-page-film" aria-hidden="true">
          <img src="/assets/atmosphere-study.png" alt="" />
        </div>
        <div className="contact-hero-copy">
          <p className="royal-kicker">Contact WAEN</p>
          <h1>A conversation can start a new path</h1>
          <p>
            Ask about curriculum pathways, school support, services or an
            expression of interest. Write to any of the three published
            Pakistan offices.
          </p>
        </div>
        <ContactLearner />
      </header>

      <section className="contact-world section-pad">
        <div className="contact-offices">
          {contact.offices.map((office, index) => (
            <article className="is-float" key={office.city}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p className="eyebrow">{office.label}</p>
              <h2>{office.city}</h2>
              <address>{office.address}</address>
              <a href={`tel:${office.tel}`} data-cursor="OPEN">
                {office.phone}
              </a>
            </article>
          ))}
        </div>

        <div className="contact-form-wrap">
          <div className="contact-form-intro">
            <p className="royal-kicker">Write to the network</p>
            <h2>What would you like to explore?</h2>
            <p>
              The form prepares an email on your device. This website does not
              retain your details.
            </p>
          </div>
          {prepared ? (
            <PreparedMessage onReset={() => setPrepared(false)} />
          ) : (
            <form className="editorial-form" onSubmit={submit}>
              <label>
                <span>Full name</span>
                <input name="fullName" autoComplete="name" required />
              </label>
              <label>
                <span>Email address</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                <span>Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label className="form-wide">
                <span>Message</span>
                <textarea name="message" rows={6} required />
              </label>
              <button
                className="form-submit"
                type="submit"
                data-cursor="ENTER"
                data-magnetic
              >
                Prepare message <ArrowIcon />
              </button>
            </form>
          )}
        </div>

        <aside className="contact-hours">
          <div>
            <span>Email</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <span>Published hours</span>
            <p>{contact.hours.weekday}</p>
            <p>{contact.hours.weekend}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}

type EoiValues = Record<string, string>;

export function EoiPage() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<EoiValues>({});
  const [prepared, setPrepared] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const { playUi } = useSound();
  const stepLabels = ["School", "Owner", "Starting point"];

  const next = () => {
    const fieldset = formRef.current?.querySelector<HTMLElement>(
      `fieldset[data-step="${step}"]`,
    );
    const controls = Array.from(
      fieldset?.querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >("input, select, textarea") ?? [],
    );
    const invalid = controls.find((control) => !control.reportValidity());
    if (invalid) {
      invalid.focus();
      return;
    }
    playUi("open");
    setStep((current) => Math.min(current + 1, stepLabels.length - 1));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openPreparedEmail("WAEN school expression of interest", {
      "School name": data.get("schoolName") ?? "",
      "Category / level": data.get("category") ?? "",
      "Street address": data.get("street") ?? "",
      City: data.get("city") ?? "",
      "ZIP / postal code": data.get("postalCode") ?? "",
      "Owner first name": data.get("ownerFirstName") ?? "",
      "Owner last name": data.get("ownerLastName") ?? "",
      "Contact number": data.get("contactNumber") ?? "",
      Email: data.get("email") ?? "",
      "Starting date": data.get("startingDate") ?? "",
      "School level": data.get("schoolLevel") ?? "",
    });
    setPrepared(true);
    playUi("success");
  };

  return (
    <main id="main-content" className="royal-page">
      <header className="eoi-hero">
        <div className="royal-page-film" aria-hidden="true">
          <img src="/assets/career-campus.png" alt="" />
        </div>
        <div>
          <p className="royal-kicker">School expression of interest</p>
          <h1>Begin with where you are</h1>
          <p>
            Share the school information published in WAEN’s existing EOI
            process. You can review it before sending from your email app.
          </p>
        </div>
      </header>

      <section className="eoi-section section-pad">
        <div className="eoi-progress" aria-label="Form progress">
          {stepLabels.map((label, index) => (
            <button
              type="button"
              key={label}
              className={index <= step ? "is-reached" : ""}
              onClick={() => index < step && setStep(index)}
              disabled={index > step}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {label}
            </button>
          ))}
          <i
            style={{
              transform: `scaleX(${step / (stepLabels.length - 1)})`,
            }}
          />
        </div>

        {prepared ? (
          <PreparedMessage onReset={() => {
            setPrepared(false);
            setStep(0);
          }} />
        ) : (
          <form
            className="eoi-form"
            ref={formRef}
            onSubmit={submit}
            onChange={(event) => {
              const target = event.target;
              if (
                !(
                  target instanceof HTMLInputElement ||
                  target instanceof HTMLSelectElement ||
                  target instanceof HTMLTextAreaElement
                )
              ) {
                return;
              }
              setValues((current) => ({
                ...current,
                [target.name]: target.value,
              }));
            }}
          >
            <fieldset data-step="0" hidden={step !== 0}>
              <legend>
                <span>01</span> Tell us about the school
              </legend>
              <label className="form-wide">
                <span>School name</span>
                <input name="schoolName" autoComplete="organization" required />
              </label>
              <label>
                <span>Category / Level</span>
                <input
                  name="category"
                  placeholder="Describe the category or level"
                  required
                />
              </label>
              <label>
                <span>City</span>
                <input name="city" autoComplete="address-level2" />
              </label>
              <label className="form-wide">
                <span>Street address</span>
                <input name="street" autoComplete="street-address" required />
              </label>
              <label>
                <span>ZIP / Postal Code</span>
                <input name="postalCode" autoComplete="postal-code" />
              </label>
            </fieldset>

            <fieldset data-step="1" hidden={step !== 1}>
              <legend>
                <span>02</span> Owner information
              </legend>
              <label>
                <span>First name</span>
                <input
                  name="ownerFirstName"
                  autoComplete="given-name"
                  required
                />
              </label>
              <label>
                <span>Last name</span>
                <input
                  name="ownerLastName"
                  autoComplete="family-name"
                  required
                />
              </label>
              <label>
                <span>Contact number</span>
                <input
                  name="contactNumber"
                  type="tel"
                  autoComplete="tel"
                  required
                />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
            </fieldset>

            <fieldset data-step="2" hidden={step !== 2}>
              <legend>
                <span>03</span> Starting point
              </legend>
              <label>
                <span>Starting date / Since</span>
                <input name="startingDate" type="date" />
              </label>
              <label>
                <span>School level</span>
                <select name="schoolLevel" required defaultValue="">
                  <option value="" disabled>
                    Select a level
                  </option>
                  <option>Kindergarten–Year 2</option>
                  <option>K–10</option>
                  <option>Years 11–12 / WACE</option>
                  <option>Year 12 / WAM</option>
                </select>
              </label>
              <div className="eoi-review form-wide">
                <p className="eyebrow">Review</p>
                <dl>
                  <div>
                    <dt>School</dt>
                    <dd>{values.schoolName || "Not entered"}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{values.category || "Not entered"}</dd>
                  </div>
                  <div>
                    <dt>Owner</dt>
                    <dd>
                      {[values.ownerFirstName, values.ownerLastName]
                        .filter(Boolean)
                        .join(" ") || "Not entered"}
                    </dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{values.email || "Not entered"}</dd>
                  </div>
                </dl>
              </div>
            </fieldset>

            <div className="eoi-controls">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                data-cursor="OPEN"
              >
                Back
              </button>
              {step < stepLabels.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  data-cursor="ENTER"
                  data-magnetic
                >
                  Continue <ArrowIcon />
                </button>
              ) : (
                <button
                  type="submit"
                  data-cursor="ENTER"
                  data-magnetic
                >
                  Prepare EOI <ArrowIcon />
                </button>
              )}
            </div>
            <p className="form-disclosure">
              This implementation opens a prepared email to{" "}
              <strong>{contact.email}</strong>. It does not store or transmit
              your information through an unverified backend.
            </p>
          </form>
        )}
      </section>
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
  return (
    <footer className="site-footer">
      {children}
      <div className="footer-top">
        <Link to="/" className="footer-brand" aria-label="WAEN home">
          <span className="brand-crest-wrap" aria-hidden="true">
            <img
              className="brand-crest"
              src="/assets/waen-logo.png"
              alt=""
            />
          </span>
          <span className="brand-lockup">
            <span>Western Australia</span>
            <span>Education Network</span>
            <strong>WAEN Pakistan</strong>
          </span>
        </Link>
        <p>
          Western Australian curriculum pathways, educator support and
          cross-cultural learning.
        </p>
        <a href={`mailto:${contact.email}`} data-cursor="OPEN">
          {contact.email}
        </a>
      </div>
      <div className="footer-navigation">
        {nav
          .filter((item) => item.items)
          .map((group) => (
            <div key={group.label}>
              <p>{group.label}</p>
              {group.items?.map((item) => (
                <Link to={item.href} key={item.href} data-cursor="OPEN">
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        <div>
          <p>Start</p>
          <Link to="/eoi-form/">Expression of interest</Link>
          <Link to="/support/">School support</Link>
          <Link to="/contact-us/">Contact WAEN</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} WAEN</span>
        <span>Western Australian Education Network</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-cursor="OPEN"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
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
