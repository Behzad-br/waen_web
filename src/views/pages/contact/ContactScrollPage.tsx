import { type FormEvent, Fragment, type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import { useSound } from "../../components/Systems";
import { contact } from "../../../models/content";
import "../opportunities/OpportunitiesScrollPage.css";
import "./ContactScrollPage.css";

const icons = {
  phone: "M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 6h18v13H3zM3 7l9 7 9-7",
  pin: "M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  chat: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
  plane: "M21 3 3 10.500l7 2.500 2.500 7zM21 3 10 13",
};

const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name]} /></svg>
);

// positions on the schematic network map, north at the top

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

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* an envelope that opens in 3D, lets its letter out and sends paper planes around it */
function Envelope() {
  const tilt = useRef<HTMLDivElement>(null);
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (calm()) return;
    const box = e.currentTarget.getBoundingClientRect();
    gsap.to(tilt.current, {
      rotationY: ((e.clientX - box.left) / box.width - 0.5) * 28,
      rotationX: -((e.clientY - box.top) / box.height - 0.5) * 22,
      duration: 0.6,
    });
  };
  return (
    <div className="ct-stage" onPointerMove={move} onPointerLeave={() => gsap.to(tilt.current, { rotationX: 0, rotationY: 0, duration: 0.8 })}>
      <svg className="ct-flight" viewBox="0 0 500 440" aria-hidden="true">
        <path id="ct-loop" d="M40 300C-10 150 130 24 270 36S500 130 466 270 330 428 200 412 74 380 40 300Z" fill="none" stroke="#a589cf" strokeWidth="2.500" strokeDasharray="6 11" strokeLinecap="round" />
        <g>
          <path d="M18 0-14-13-7 0-14 13Z" fill="#5b3490" />
          <path d="M18 0-7 0-14 13Z" fill="#c9a468" />
          <animateMotion dur="9s" repeatCount="indefinite" rotate="auto"><mpath href="#ct-loop" /></animateMotion>
        </g>
        {[0, 3, 6].map((begin) => (
          <circle r="5" fill="#c9a468" key={begin}>
            <animateMotion dur="9s" begin={`-${begin + 1}s`} repeatCount="indefinite"><mpath href="#ct-loop" /></animateMotion>
          </circle>
        ))}
      </svg>

      <div className="ct-tilt" ref={tilt}>
        <div className="ct-envelope" aria-hidden="true">
          <span className="ct-env-back" />
          <span className="ct-env-flap" />
          <div className="ct-env-letter">
            <img src="/assets/waen-crest.png" alt="" />
            <strong>Hello WAEN</strong>
            <i /><i /><i />
          </div>
          <span className="ct-env-front" />
          <span className="ct-env-seal">✦</span>
        </div>
      </div>

      {(["phone", "mail", "pin", "chat"] as const).map((name, i) => (
        <span className={`ct-bubble ct-bubble--${i + 1}`} aria-hidden="true" key={name}><Icon name={name} /></span>
      ))}
    </div>
  );
}

/* a rotating radar that finds the Gujranwala head office */
function Offices() {
  const [copied, setCopied] = useState(false);
  const office = contact.offices.find((o) => o.city === "Gujranwala")!;

  const copy = () => {
    navigator.clipboard?.writeText(office.phone).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="ct-offices">
      <div className="ct-radar" data-reveal>
        <div className="ct-sweep" aria-hidden="true" />
        <svg viewBox="0 0 400 400" role="img" aria-label="Location marker for the Gujranwala head office">
          {[60, 112, 164].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#fff" strokeOpacity="0.17" />
          ))}
          <path d="M200 24v352M24 200h352" stroke="#fff" strokeOpacity="0.1" />
          <g className="ct-spot is-on">
            <circle className="ct-ping" cx="200" cy="200" r="14" fill="none" stroke="#f1d9aa" strokeWidth="2.500" />
            <circle className="ct-dot" cx="200" cy="200" r="11" />
            <text x="200" y="166" textAnchor="middle">{office.city}</text>
          </g>
        </svg>
      </div>

      <div className="ct-list">
        <article className="ct-office is-on" data-3d>
          <i className="ct-office-icon"><Icon name="pin" /></i>
          <div>
            <small>{office.label}</small>
            <h3>{office.city}</h3>
            <address>{office.address}</address>
            <div className="ct-office-actions">
              <a href={`tel:${office.tel}`}><Icon name="phone" />{office.phone}</a>
              <button type="button" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

const empty = { fullName: "", email: "", phone: "", message: "" };

function mailLinks(v: typeof empty) {
  const body = encodeURIComponent(
    [
      ["Full name", v.fullName],
      ["Email address", v.email],
      ["Phone number", v.phone],
      ["Message", v.message],
    ].map(([label, value]) => `${label}:\n${value.trim() || "—"}`).join("\n\n"),
  );
  const subject = encodeURIComponent("WAEN website enquiry");
  return {
    app: `mailto:${contact.email}?subject=${subject}&body=${body}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${subject}&body=${body}`,
  };
}

/* the letter writes itself while the visitor types, then flies away */
function Writer() {
  const [values, setValues] = useState(empty);
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const paper = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const { playUi } = useSound();
  const done = Object.values(values).filter((v) => v.trim()).length;

  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = mailLinks(values).app;
    playUi("success");
    if (calm()) return setState("sent");
    setState("sending");
    gsap.timeline({ onComplete: () => setState("sent") })
      .to(paper.current, { rotationX: 78, scale: 0.35, autoAlpha: 0, transformPerspective: 900, duration: 0.7, ease: "power2.in" })
      .fromTo(plane.current, { autoAlpha: 0, scale: 0.2, x: 0, y: 0, rotation: -20 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2)" })
      .to(plane.current, { x: -60, y: 40, rotation: 12, duration: 0.35 })
      .to(plane.current, { x: 460, y: -380, rotation: -18, scale: 0.35, autoAlpha: 0, duration: 0.9, ease: "power2.in" });
  };

  const reset = () => {
    setValues(empty);
    setState("writing");
    gsap.set(paper.current, { clearProps: "all" });
  };

  return (
    <div className="ct-writer">
      <form className="ct-form" onSubmit={submit} data-reveal>
        <label><span>Full name</span><input value={values.fullName} onChange={set("fullName")} autoComplete="name" required /></label>
        <div className="ct-form-pair">
          <label><span>Email address</span><input type="email" value={values.email} onChange={set("email")} autoComplete="email" required /></label>
          <label><span>Phone number</span><input type="tel" value={values.phone} onChange={set("phone")} autoComplete="tel" required /></label>
        </div>
        <label><span>Message</span><textarea rows={5} value={values.message} onChange={set("message")} required /></label>
        <button type="submit" className="opx-btn ct-btn" disabled={state !== "writing"}>
          Send message <Icon name="plane" />
        </button>
        <p>Send opens your email with the message ready. This website does not retain your details.</p>
      </form>

      <div className="ct-preview" data-reveal>
        <div className="ct-meter" aria-hidden="true">
          <span style={{ width: `${(done / 4) * 100}%` }} />
        </div>
        <div className="ct-desk">
          <div className="ct-paper" ref={paper} aria-hidden="true">
            <header>
              <img src="/assets/waen-crest.png" alt="" />
              <div><small>To</small><strong>{contact.email}</strong></div>
              <b className={done === 4 ? "is-ready" : ""}>{done === 4 ? "Ready" : `${done}/4`}</b>
            </header>
            <dl>
              <div><dt>From</dt><dd>{values.fullName || <em>Your name</em>}</dd></div>
              <div><dt>Email</dt><dd>{values.email || <em>Your email</em>}</dd></div>
              <div><dt>Phone</dt><dd>{values.phone || <em>Your number</em>}</dd></div>
            </dl>
            <p className="ct-ink">{values.message || <em>Your message will appear here as you type…</em>}<span className="ct-caret" /></p>
          </div>
          <div className="ct-plane" ref={plane} aria-hidden="true">
            <svg viewBox="0 0 120 100"><path d="M115 5 5 45l40 14z" fill="#7d52b8" /><path d="M115 5 45 59l8 36z" fill="#4c1d95" /><path d="M115 5 53 95l16-24 24 9z" fill="#c9a468" /></svg>
          </div>
          {state === "sent" && (
            <div className="ct-sent" role="status">
              <span>✓</span>
              <h3>One last step: press send in your email.</h3>
              <p>Your message to {contact.email} is ready. If your email app did not open, use Gmail.</p>
              <a className="opx-btn ct-btn" href={mailLinks(values).gmail} target="_blank" rel="noopener noreferrer">Send with Gmail <Icon name="plane" /></a>
              <a className="ct-again" href={mailLinks(values).app}>Open email app again</a>
              <button type="button" className="opx-btn opx-btn--soft" onClick={reset}>Prepare another message</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Clock({ title, text, start, from, to }: { title: string; text: string; start: number; from: string; to: string }) {
  return (
    <article className="ct-hours" data-3d>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="#fff" stroke="#e8ddf8" strokeWidth="9" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="#5b3490" strokeWidth="9" strokeLinecap="round" pathLength={12} strokeDasharray="8 12" transform={`rotate(${start * 30 - 90} 60 60)`} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M60 17v6" stroke="#9b8bbd" strokeWidth="2" transform={`rotate(${i * 30} 60 60)`} />
        ))}
        <g className="ct-hand" style={{ "--from": `${start * 30}deg`, "--to": `${start * 30 + 240}deg` } as React.CSSProperties}>
          <path d="M60 60V28" stroke="#c9a468" strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle cx="60" cy="60" r="6" fill="#35195c" />
      </svg>
      <div>
        <small>{title}</small>
        <h3>{text}</h3>
        <p>{from} <span aria-hidden="true">→</span> {to}</p>
      </div>
    </article>
  );
}

export default function ContactScrollPage() {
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
          gsap.from(el.querySelectorAll(".opx-w"), { y: 55, autoAlpha: 0, rotateX: -70, duration: 0.9, stagger: 0.07, ease: "back.out(1.5)", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-3d]", root).forEach((el) => {
          gsap.fromTo(el, { transformPerspective: 1100, rotationX: 40, y: 70, autoAlpha: 0.1 }, { rotationX: 0, y: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 99%", end: "top 70%", scrub: 0.6 } });
        });
        gsap.from(".ct-envelope", { rotationY: -180, scale: 0.4, autoAlpha: 0, duration: 1.4, ease: "back.out(1.4)" });
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  const [weekday, weekend] = [contact.hours.weekday.split(" · "), contact.hours.weekend.split(" · ")];

  return (
    <div className="opx-root ct-root" id="main-content" ref={scope}>
      <Metadata
        title="Contact WAEN · Western Australian Education Network"
        description="Contact the WAEN head office in Gujranwala and ask about curriculum, support or services."
        canonical="https://waen.com.au/contact-us/"
      />

      <header className="opx-hero ct-hero">
        <div className="opx-sky" aria-hidden="true">
          <span className="opx-blob opx-blob--a" />
          <span className="opx-blob opx-blob--b" />
        </div>
        <div className="opx-wrap opx-hero-inner">
          <div className="opx-hero-copy">
            <p className="opx-pill" data-reveal>Contact WAEN</p>
            <Title as="h1" className="opx-title--hero" dark="A Conversation Can" purple="Start a New Path." />
            <div className="ct-block" data-reveal>
              Ask about curriculum pathways, school support, services or an expression of interest. Write to our Gujranwala
              head office.
            </div>
            <div className="opx-cta-links ct-hero-links" data-reveal>
              <button type="button" className="opx-btn ct-btn" onClick={() => jump("write")}>Write a message <Icon name="plane" /></button>
              <a className="opx-btn opx-btn--soft ct-soft" href={`tel:${contact.offices[0].tel}`}><Icon name="phone" /> Call head office</a>
            </div>
          </div>
          <Envelope />
        </div>
      </header>

      <section className="ct-section">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>Visit us</p>
            <Title dark="Our Gujranwala" purple="Head Office." />
          </div>
          <Offices />
        </div>
      </section>

      <section className="ct-section ct-section--tint" id="write">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>Write to the network</p>
            <Title dark="What Would You" purple="Like to Explore?" />
          </div>
          <Writer />
        </div>
      </section>

      <section className="ct-section">
        <div className="opx-wrap">
          <div className="opx-center">
            <p className="opx-pill" data-reveal>Published hours</p>
            <Title dark="Reach Us" purple="All Week." />
          </div>
          <div className="ct-week">
            <Clock title="Weekdays" text={weekday[0]} start={9} from={weekday[1].split("–")[0]} to={weekday[1].split("–")[1]} />
            <Clock title="Weekend" text={weekend[0]} start={10} from={weekend[1].split("–")[0]} to={weekend[1].split("–")[1]} />
          </div>
          <a className="ct-mail" href={`mailto:${contact.email}`} data-reveal>
            <i><Icon name="mail" /></i>
            <span><small>Email</small><strong>{contact.email}</strong></span>
            <b aria-hidden="true">→</b>
          </a>
        </div>
      </section>
    </div>
  );
}
