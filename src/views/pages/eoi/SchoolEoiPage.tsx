import { type FormEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { Metadata } from "../../components/Pages";
import { contact } from "../../../models/content";
import "../opportunities/OpportunitiesScrollPage.css";
import "./SchoolEoiPage.css";
import { buildEoiPdf } from "../../../controllers/eoiPdf";
import { WHATSAPP_NUMBER } from "../../../models/chatKnowledge";

type Values = Record<string, string | string[]>;

interface Field {
  id: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "area" | "select" | "radio" | "checks";
  options?: string[];
  required?: boolean | ((v: Values) => boolean);
  wide?: boolean;
  /** option that reveals a free-text box, stored as `${id}_other` */
  other?: string;
}

interface Section {
  num: string;
  title: string;
  hint?: string;
  bullets?: string[];
  fields: Field[];
}

const YES_NO = ["Yes", "No"];
const MONTHS = "January February March April May June July August September October November December".split(" ");
const EXISTING = "Applying on behalf of an existing school";
const existing = (v: Values) => v.applicationType === EXISTING;

const sections: Section[] = [
  {
    num: "1",
    title: "Applicant Details",
    fields: [
      { id: "title", label: "Title" },
      { id: "firstName", label: "First Name", required: true },
      { id: "lastName", label: "Last Name", required: true },
      { id: "preferredName", label: "Preferred Name" },
      { id: "email", label: "Applicant Email", type: "email", required: true },
      { id: "phone", label: "Phone/s (with country code)", type: "tel", required: true },
      {
        id: "describes",
        label: "Choose the option that best describes you",
        type: "radio",
        wide: true,
        required: true,
        other: "Other (please describe)",
        options: ["I am a school owner / school director", "I am a business / trust / company owner", "I am an independent applicant representing an educational organisation", "I am an SCSA Associate", "Other (please describe)"],
      },
      { id: "organisation", label: "Name of Educational Organisation (if applicable)", wide: true },
      { id: "relationship", label: "Relationship to School (Position / Role)", wide: true },
    ],
  },
  {
    num: "2",
    title: "Application Type",
    fields: [
      { id: "applicationType", label: "Application Type", type: "radio", wide: true, required: true, options: [EXISTING, "Applying on behalf of a new school", "Applying on behalf of a future school", "None of these apply"] },
    ],
  },
  {
    num: "2A",
    title: "School Details",
    hint: "Existing School Applicants Only",
    fields: [
      { id: "schoolName", label: "School Name", wide: true, required: existing },
      { id: "street", label: "Street Address", wide: true },
      { id: "suburb", label: "Suburb/Area" },
      { id: "country", label: "Country" },
      { id: "state", label: "State/Province/Region" },
      { id: "postcode", label: "Postal Code/Zip Code" },
      { id: "schoolType", label: "School Type" },
      { id: "established", label: "Year of Establishment", type: "number" },
      { id: "campuses", label: "Number of Campuses", type: "number" },
      { id: "multiCampus", label: "Will WA Curriculum be implemented at multiple campuses?", type: "radio", options: YES_NO },
      { id: "yearLevels", label: "Current Year Levels Offered", type: "checks", wide: true, other: "Other", options: ["Pre-K", "Kindergarten", "Pre-Primary", "Years 1–3", "Years 4–6", "Years 7–10", "Years 11–12", "Other"] },
      { id: "curricula", label: "Current Curriculum Offering/s", type: "checks", wide: true, other: "Other", options: ["National Curriculum", "Cambridge A-Levels (GCE Advanced Level)", "International Baccalaureate (IB)", "Other"] },
      { id: "language", label: "Language used for Teaching, Assessing & Reporting", wide: true, required: existing },
      { id: "model", label: "WA Curriculum Implementation Model", type: "radio", wide: true, options: ["In addition to current curriculum (students choose one)", "Alongside current curriculum (students must do both)", "As a replacement to current curriculum"] },
      { id: "affiliation", label: "School Affiliation: will the school be affiliated with", type: "checks", wide: true, options: ["Other Schools", "Universities"] },
      { id: "startDate", label: "Proposed student start date", type: "date" },
      { id: "recruitment", label: "Recruitment period for start date", type: "date" },
      { id: "commencementMore", label: "School commencement: further details (if any)", type: "area", wide: true },
    ],
  },
  {
    num: "3",
    title: "School Ownership Details",
    fields: [
      { id: "ownershipType", label: "Type of Ownership", required: true },
      { id: "ownerName", label: "Name of Owner", required: true },
      { id: "sameAddress", label: "Owner address same as school address?", type: "radio", options: YES_NO, wide: true },
      { id: "ownerAddress", label: "Owner Address", wide: true },
      { id: "ownershipMore", label: "Further details about ownership", type: "area", wide: true },
    ],
  },
  {
    num: "4A",
    title: "Academic Calendar Details",
    fields: [
      { id: "yearStart", label: "Current academic year start month", type: "select", options: MONTHS },
      { id: "yearEnd", label: "Current academic year end month", type: "select", options: MONTHS },
      { id: "sameCalendar", label: "Will the school follow the same calendar for WA Curriculum?", type: "radio", options: YES_NO, wide: true },
    ],
  },
  {
    num: "5",
    title: "WA Curriculum Program Selection",
    fields: [
      { id: "programs", label: "Select the program(s) you are interested in", type: "checks", wide: true, required: true, options: ["WA Early Years Learning Program International (KG–Year 2)", "WA Kindergarten to Year 10 Curriculum International (KG–Year 10)", "WA Certificate of Education (WACE) International (Years 11–12)", "WA Matriculation Program International (Year 12 only)"] },
    ],
  },
  {
    num: "6",
    title: "Pricing",
    fields: [
      { id: "pricing", label: "Have you discussed pricing with WAEN / SCSA?", type: "radio", options: YES_NO, wide: true },
      { id: "pricingMore", label: "Pricing details (if any)", type: "area", wide: true },
    ],
  },
  {
    num: "7",
    title: "Director / Owner / Principal Endorsement",
    hint: "The Director/Owner/Principal confirms the school will:",
    bullets: ["Deliver WA programs to prescribed SCSA standards", "Participate in curriculum and assessment preparation", "Engage in moderation processes", "Undertake EAL/D eligibility processes (where relevant)", "Participate in OLNA literacy and numeracy assessment", "Follow SCSA Activities Schedule", "Adhere to SCSA examination processes", "Access teacher support materials and annotated samples", "Ensure buildings and resources meet required standards"],
    fields: [
      { id: "agreement", label: "Agreement", type: "checks", wide: true, required: true, options: ["Ticking this box confirms agreement with WAEN / SCSA requirements"] },
      { id: "ackName", label: "Director / Owner / Principal Name", required: true },
      { id: "ackEmail", label: "Director / Owner / Principal Email", type: "email", required: true },
      { id: "verify", label: "Can the Director / Principal be contacted to verify endorsement?", type: "radio", options: YES_NO, wide: true, required: true },
    ],
  },
];

const submitPhone = contact.offices.find((o) => o.city === "Islamabad")!.phone;
const NOTE = "This is an initial Expression of Interest (EoI) form intended to collect complete preliminary information from your school. Please be advised that the official online EoI submission to SCSA International will be completed by WAEN Pakistan staff on behalf of your institution.";

function answerOf(f: Field, v: Values) {
  const raw = v[f.id];
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return list.map((item) => (item === f.other && v[`${f.id}_other`] ? `${item}: ${v[`${f.id}_other`]}` : item)).join("; ");
}

const rowsOf = (s: Section, v: Values): [string, string][] => s.fields.map((f) => [f.label, answerOf(f, v)]);

function asText(v: Values) {
  const blocks = sections.map((s) => {
    const lines = rowsOf(s, v).map(([label, value]) => `${label}: ${value || "—"}`);
    return `${s.num}. ${s.title}${s.bullets ? `\n${s.bullets.map((b) => `• ${b}`).join("\n")}` : ""}\n${lines.join("\n")}`;
  });
  return `Western Australian (WA) Curriculum — SCSA International\nExpression of Interest (EoI): School Application Form Stage 1\n\n${blocks.join("\n\n")}\n\nSubmitted To: Western Australia Education Network (WAEN) Pakistan\nEmail: ${contact.email}\nPhone: ${submitPhone}\n\nNote: ${NOTE}`;
}

function makePdf(v: Values, logo: HTMLImageElement | null) {
  const who = String(v.schoolName || v.organisation || `${v.firstName ?? ""} ${v.lastName ?? ""}`).trim();
  const name = `WAEN-EoI-${who.replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 60) || "school"}.pdf`;
  const blob = buildEoiPdf({
    sections: sections.map((s) => ({ num: s.num, title: s.title, hint: s.hint, bullets: s.bullets, rows: rowsOf(s, v) })),
    submittedTo: ["Western Australia Education Network (WAEN) Pakistan", `Email: ${contact.email}`, `Phone: ${submitPhone}`],
    note: NOTE,
    logo,
  });
  return new File([blob], name, { type: "application/pdf" });
}

function save(file: File) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const whatsappLink = (v: Values, file: File) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Assalam-o-Alaikum WAEN, I am submitting a School Expression of Interest.\nApplicant: ${v.firstName ?? ""} ${v.lastName ?? ""}${v.schoolName ? `\nSchool: ${v.schoolName}` : ""}\nI am attaching the completed PDF: ${file.name}`,
  )}`;

export default function SchoolEoiPage() {
  const scope = useRef<HTMLElement>(null);
  const [values, setValues] = useState<Values>({});
  const [error, setError] = useState("");
  const [ready, setReady] = useState("");
  const [pdf, setPdf] = useState<File | null>(null);
  const logo = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/assets/waen-crest.png";
    logo.current = img;
  }, []);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      window.scrollTo(0, 0);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".eoi-head > *", { y: 46, rotationX: -50, autoAlpha: 0, transformPerspective: 800, duration: 0.9, stagger: 0.12, ease: "back.out(1.4)" });
        gsap.utils.toArray<HTMLElement>(".eoi-card").forEach((card) => {
          gsap.from(card, { y: 80, rotationX: 24, autoAlpha: 0, transformPerspective: 1200, transformOrigin: "50% 0%", duration: 0.9, ease: "waen-flow", clearProps: "all", scrollTrigger: { trigger: card, start: "top 94%", once: true } });
        });
      });
      ScrollTrigger.refresh();
    },
    { scope },
  );

  const set = (id: string, value: string | string[]) => {
    setValues((v) => ({ ...v, [id]: value }));
    setError("");
    setReady("");
  };
  const toggle = (id: string, option: string) => {
    const list = (values[id] as string[]) ?? [];
    set(id, list.includes(option) ? list.filter((o) => o !== option) : [...list, option]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const missing = sections.flatMap((s) => s.fields).find((f) => f.type === "checks" && f.required && !(values[f.id] as string[] | undefined)?.length);
    if (missing) {
      setError(missing.id === "programs" ? "Please select at least one program in section 5." : "Please tick the endorsement agreement in section 7.");
      document.getElementById(`field-${missing.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const file = makePdf(values, logo.current);
    setPdf(file);
    setReady(asText(values));
    setCopied(false);
    // both happen on the visitor's click, so the browser allows them
    save(file);
    window.open(whatsappLink(values, file), "_blank", "noopener");
    window.setTimeout(() => document.getElementById("eoi-ready")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const subject = encodeURIComponent(`School Expression of Interest · ${(values.schoolName as string) || (values.organisation as string) || `${values.firstName ?? ""} ${values.lastName ?? ""}`.trim()}`);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${subject}&body=${encodeURIComponent(ready)}`;
  // many email apps cut long mailto links, so a long form is pasted in by the applicant
  const full = encodeURIComponent(ready);
  const mailto = `mailto:${contact.email}?subject=${subject}&body=${full.length < 1800 ? full : encodeURIComponent("Please paste your copied EoI form here, or attach the downloaded PDF.")}`;

  const copy = () => navigator.clipboard?.writeText(ready).then(() => setCopied(true), () => setCopied(false));

  const renderField = (f: Field) => {
    const required = typeof f.required === "function" ? f.required(values) : !!f.required;
    const value = values[f.id];
    const disabled = f.id === "ownerAddress" && values.sameAddress === "Yes";
    const label = (
      <>
        {f.label}
        {required && <em aria-hidden="true"> *</em>}
      </>
    );
    if (f.type === "radio" || f.type === "checks") {
      const multi = f.type === "checks";
      const picked = (option: string) => (multi ? !!(value as string[] | undefined)?.includes(option) : value === option);
      return (
        <fieldset className={`eoi-field${f.wide ? " eoi-wide" : ""}`} id={`field-${f.id}`} key={f.id}>
          <legend>{label}</legend>
          <div className={`eoi-options${f.options!.every((o) => o.length < 22) ? " eoi-options--row" : ""}`}>
            {f.options!.map((o) => (
              <label className={picked(o) ? "eoi-option eoi-option--on" : "eoi-option"} key={o}>
                <input type={multi ? "checkbox" : "radio"} name={f.id} checked={picked(o)} required={!multi && required} onChange={() => (multi ? toggle(f.id, o) : set(f.id, o))} />
                <span>{o}</span>
              </label>
            ))}
          </div>
          {f.other && picked(f.other) && (
            <input className="eoi-input" aria-label={`${f.label}: please describe`} placeholder="Please describe" value={(values[`${f.id}_other`] as string) ?? ""} onChange={(e) => set(`${f.id}_other`, e.target.value)} />
          )}
        </fieldset>
      );
    }
    const common = {
      className: "eoi-input",
      id: `field-${f.id}`,
      required,
      disabled,
      value: disabled ? "" : ((value as string) ?? ""),
      onChange: (e: { target: { value: string } }) => set(f.id, e.target.value),
    };
    return (
      <div className={`eoi-field${f.wide ? " eoi-wide" : ""}`} key={f.id}>
        <label htmlFor={`field-${f.id}`}>{label}</label>
        {f.type === "area" ? (
          <textarea {...common} rows={3} />
        ) : f.type === "select" ? (
          <select {...common}>
            <option value="">Select month</option>
            {f.options!.map((o) => <option key={o}>{o}</option>)}
          </select>
        ) : (
          <input {...common} type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} placeholder={disabled ? "Same as school address" : undefined} />
        )}
      </div>
    );
  };

  return (
    <main className="opx-root eoi-root" id="main-content" ref={scope}>
      <Metadata
        title="School Expression of Interest · WAEN"
        description="Expression of Interest (EoI): School Application Form Stage 1 for the Western Australian Curriculum."
        canonical="https://waen.com.au/for-schools/eoi/"
      />
      <div className="eoi-wrap">
        <div className="eoi-head">
          <Link to="/for-schools/" className="eoi-back">← For Schools</Link>
          <p className="eoi-kicker">Western Australian (WA) Curriculum</p>
          <h1 className="opx-title opx-title--chapter">
            <span className="opx-wi opx-wi--dark">Expression of</span> <span className="opx-wi opx-wi--purple">Interest.</span>
          </h1>
          <p className="eoi-block">
            School Curriculum and Standards Authority (SCSA) International · Government of Western Australia
            <strong>Expression of Interest (EoI): School Application Form · Stage 1</strong>
          </p>
        </div>

        <form onSubmit={submit}>
          {sections.map((s) => (
            <section className="eoi-card" key={s.num} aria-labelledby={`eoi-${s.num}`}>
              <header>
                <b>{s.num}</b>
                <div>
                  <h2 id={`eoi-${s.num}`}>{s.title}</h2>
                  {s.hint && <p>{s.hint}</p>}
                </div>
              </header>
              {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              <div className="eoi-grid">{s.fields.map(renderField)}</div>
            </section>
          ))}

          <section className="eoi-card eoi-submit">
            <h2>Submission</h2>
            <p><strong>Submitted To:</strong> Western Australia Education Network (WAEN) Pakistan</p>
            <p>Email: <a href={`mailto:${contact.email}`}>{contact.email}</a><br />Phone: <a href={`tel:${submitPhone.replace(/\s/g, "")}`}>{submitPhone}</a></p>
            <p className="eoi-note"><strong>Note:</strong> {NOTE}</p>
            {error && <p className="eoi-error" role="alert">{error}</p>}
            <p>On submit, a PDF of your complete form is saved to your device and the WAEN WhatsApp chat ({submitPhone}) opens. Attach the PDF there and press send.</p>
            <button type="submit" className="eoi-btn">Submit &amp; Send on WhatsApp <span aria-hidden="true">→</span></button>
          </section>
        </form>

        {ready && pdf && (
          <section className="eoi-card eoi-ready" id="eoi-ready" role="status">
            <h2>Your PDF is ready. Now send it on WhatsApp.</h2>
            <p>
              <strong>{pdf.name}</strong> has been saved to your device. In the WAEN WhatsApp chat, tap the attach
              button (📎), choose <strong>Document</strong>, select this PDF and press send. The form is not sent until
              you do this.
            </p>
            <div className="eoi-actions">
              <a className="eoi-btn eoi-btn--wa" href={whatsappLink(values, pdf)} target="_blank" rel="noopener noreferrer">Open WhatsApp chat</a>
              {navigator.canShare?.({ files: [pdf] }) && (
                <button type="button" className="eoi-btn eoi-btn--soft" onClick={() => navigator.share({ files: [pdf], title: pdf.name }).catch(() => {})}>Share PDF</button>
              )}
              <button type="button" className="eoi-btn eoi-btn--soft" onClick={() => save(pdf)}>Download PDF again</button>
              <a className="eoi-btn eoi-btn--soft" href={gmail} target="_blank" rel="noopener noreferrer">Send with Gmail</a>
              <a className="eoi-btn eoi-btn--soft" href={mailto} onClick={() => full.length >= 1800 && copy()}>Open email app</a>
              <button type="button" className="eoi-btn eoi-btn--soft" onClick={copy}>{copied ? "Copied ✓" : "Copy form text"}</button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
