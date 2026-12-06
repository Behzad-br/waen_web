"use client";

import { Link } from "react-router-dom";
import { useMemo, useRef, useEffect, useState, type FormEvent } from "react";
import { onScrollProgress, scrollState } from "../../../../controllers/for-schools/scrollStore";
import { brand, hero, ui } from "../../../../models/forSchoolsConfig";

interface Panel {
  id: string;
  start: number;
  end: number;
  align: "center" | "left" | "right";
  valign: "top" | "center" | "bottom";
  content: React.ReactNode;
  staticStart?: boolean;
  staticEnd?: boolean;
  maxWidth?: string;
}

// ── SCENE PANEL WRAPPER WITH SAFE HEADER & DOCK OFFSETS ──────────────────────

function ScenePanel({ panel }: { panel: Panel }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = (progress: number) => {
      const inRange = progress >= panel.start - 0.005 && progress <= panel.end + 0.005;
      if (!inRange) {
        if (el.style.visibility !== "hidden") {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
        }
        return;
      }

      const localT = (progress - panel.start) / (panel.end - panel.start);
      const clampedT = Math.max(0, Math.min(1, localT));
      const fadeWindow = 0.16;

      const opacity =
        panel.staticStart && clampedT < fadeWindow ? 1
        : clampedT < fadeWindow ? clampedT / fadeWindow
        : panel.staticEnd && clampedT > 1 - fadeWindow ? 1
        : clampedT > 1 - fadeWindow ? (1 - clampedT) / fadeWindow
        : 1;

      const translateY =
        panel.staticStart && clampedT < fadeWindow ? 0
        : clampedT < fadeWindow ? (1 - clampedT / fadeWindow) * 18
        : clampedT > 1 - fadeWindow && !panel.staticEnd ? ((clampedT - (1 - fadeWindow)) / fadeWindow) * -14
        : 0;

      el.style.visibility = "visible";
      el.style.opacity = String(opacity);
      el.style.transform = `translateY(${translateY}px)`;
      el.style.pointerEvents = opacity > 0.4 ? "auto" : "none";
    };

    update(scrollState.progress);
    return onScrollProgress(update);
  }, [panel]);

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 z-20 flex flex-col items-center justify-start sm:justify-center pointer-events-none"
      style={{
        // Safe bounds below the top header and above the bottom dock
        top: "clamp(74px, 9.5vh, 88px)",
        bottom: "clamp(62px, 8.5vh, 76px)",
        opacity: 0,
        visibility: "hidden",
        transform: "translateY(18px)",
        willChange: "opacity, transform",
        padding: "clamp(4px, 1vh, 14px) clamp(0.75rem, 3vw, 2rem)",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <div
        className="w-full my-auto py-1 pointer-events-auto shrink-0"
        style={{
          maxWidth: panel.maxWidth ?? "min(920px, 95vw)",
        }}
      >
        {panel.content}
      </div>
    </div>
  );
}

function ScrollIndicator() {
  return null;
}

// ── REUSABLE LUXURY COMPACT GLASS CONTAINER ──────────────────────────────────

function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="glass-panel pointer-events-auto w-full relative overflow-hidden text-left"
      style={{
        borderRadius: "20px",
        background: "linear-gradient(145deg, rgba(32, 14, 46, 0.96) 0%, rgba(16, 7, 26, 0.98) 60%, rgba(26, 10, 38, 0.96) 100%)",
        border: "1px solid rgba(223, 190, 122, 0.35)",
        boxShadow: "0 22px 54px rgba(0,0,0,0.8), 0 0 44px rgba(110,48,143,0.32), inset 0 1px 0 rgba(255,255,255,0.12)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "clamp(16px, 2.4vw, 26px)",
      }}
    >
      {/* Ambient background glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse 65% 55% at 10% 20%, rgba(223,190,122,0.1) 0%, transparent 70%), radial-gradient(ellipse 55% 65% at 90% 85%, rgba(126,34,206,0.14) 0%, transparent 75%)",
        }}
      />
      <div className="relative z-10 flex flex-col">{children}</div>
    </div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-1.5">
      <span className="w-6 h-[2px] bg-gradient-to-r from-[var(--waen-purple)] to-[var(--gold)]" />
      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 700,
          fontSize: "clamp(0.58rem, 0.95vw, 0.68rem)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--gold)",
        }}
      >
        {children}
      </span>
    </div>
  );
}

function SectionTitle({ main, accent }: { main: string; accent?: string }) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-serif)",
        fontWeight: 300,
        fontSize: "clamp(1.2rem, 2vw, 1.7rem)",
        color: "#ffffff",
        lineHeight: 1.2,
        margin: "0 0 10px 0",
      }}
    >
      {main} {accent && <em className="italic text-[var(--gold)] font-light">{accent}</em>}
    </h2>
  );
}

// ── CHAPTER 0: HERO ──────────────────────────────────────────────────────────

function Hero() {
  return (
    <div className="flex flex-col items-center gap-5 select-none text-center">
      {hero.eyebrow && (
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 400,
            fontSize: "clamp(0.65rem, 1vw, 0.82rem)",
            letterSpacing: "0.6em",
            textTransform: "uppercase",
            color: "#DFBE7A",
            textShadow: "0 2px 24px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.5)",
            animation: "hero-fade-up 0.7s cubic-bezier(0.25, 0.8, 0.25, 1) 0.1s both",
          }}
        >
          {hero.eyebrow}
        </span>
      )}

      <h1
        className="font-bold tracking-tight text-center max-w-4xl px-4 select-none my-1"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(2.35rem, 5.6vw, 4.6rem)",
          fontWeight: 850,
          lineHeight: 1.15,
          letterSpacing: "-0.035em",
          background: "linear-gradient(135deg, #E9D5FF 0%, #C084FC 25%, #9333EA 55%, #5B3490 90%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "#5B3490",
          filter: "drop-shadow(0 4px 30px rgba(91, 52, 144, 0.6)) drop-shadow(0 2px 10px rgba(0, 0, 0, 0.85))",
          animation: "hero-fade-up 1.0s cubic-bezier(0.22, 0.88, 0.36, 1.0) 0.35s both",
        }}
      >
        {hero.wordmark}
      </h1>

      {brand.locationCode && (
        <div className="flex items-center gap-4" style={{ animation: "hero-fade-up 0.6s ease-out 0.7s both" }}>
          <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, transparent, #9333EA)", opacity: 0.8 }} />
          <span
            className="font-ui tracking-[0.55em]"
            style={{
              fontSize: "0.62rem",
              color: "#DFBE7A",
              fontWeight: 600,
              textShadow: "0 0 20px rgba(223,190,122,0.6), 0 2px 12px rgba(0,0,0,0.9)",
            }}
          >
            {brand.locationCode} · SCSA AFFILIATION
          </span>
          <div className="w-10 h-px" style={{ background: "linear-gradient(90deg, #9333EA, transparent)", opacity: 0.8 }} />
        </div>
      )}

      {hero.tagline && (
        <p
          className="font-ui text-center"
          style={{
            fontSize: "clamp(0.55rem, 1.8vw, 0.74rem)",
            letterSpacing: "0.28em",
            color: "#FAF8FF",
            textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.6)",
            animation: "hero-fade-up 0.6s ease-out 2.1s both",
          }}
        >
          {hero.tagline}
        </p>
      )}
    </div>
  );
}

// ── CHAPTER 1: STATUTORY EDUCATION FRAMEWORK ─────────────────────────────────

function StatutoryFrameworkCard() {
  return (
    <GlassCard>
      <SectionEyebrow>BECOME A WA CURRICULUM SCHOOL</SectionEyebrow>
      <SectionTitle main="Bring Western Australian Curriculum to" accent="Your Institution." />

      <div className="flex flex-col gap-2.5 mt-1">
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(0.85rem, 1.15vw, 0.96rem)",
            lineHeight: 1.6,
            color: "#E2D9EC",
          }}
        >
          Schools in Pakistan can explore opportunities to deliver authorised Western Australian Curriculum programmes
          through the <strong className="text-white font-semibold">School Curriculum and Standards Authority (SCSA)</strong>,
          a statutory authority of the Government of Western Australia.
        </p>

        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(0.85rem, 1.15vw, 0.96rem)",
            lineHeight: 1.6,
            color: "#E2D9EC",
          }}
        >
          <strong className="text-[var(--gold)] font-semibold">Western Australia Education Network (WAEN)</strong> facilitates
          institutional engagement, application preparation and implementation readiness, connecting interested schools
          with the relevant SCSA processes.
        </p>

        {/* Strategic pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2 pt-2.5 border-t border-[rgba(223,190,122,0.2)]">
          <div className="p-3 rounded-lg bg-[rgba(110,48,143,0.2)] border border-[rgba(223,190,122,0.25)] flex flex-col gap-1">
            <span className="text-[0.58rem] tracking-[0.2em] uppercase text-[var(--gold)] font-bold">AUTHORITY</span>
            <span className="text-white text-[0.82rem] font-medium leading-snug">Statutory SCSA Australian Curriculum</span>
          </div>
          <div className="p-3 rounded-lg bg-[rgba(110,48,143,0.2)] border border-[rgba(223,190,122,0.25)] flex flex-col gap-1">
            <span className="text-[0.58rem] tracking-[0.2em] uppercase text-[var(--gold)] font-bold">RECOGNITION</span>
            <span className="text-white text-[0.82rem] font-medium leading-snug">Global WACE &amp; ATAR Portability</span>
          </div>
          <div className="p-3 rounded-lg bg-[rgba(110,48,143,0.2)] border border-[rgba(223,190,122,0.25)] flex flex-col gap-1">
            <span className="text-[0.58rem] tracking-[0.2em] uppercase text-[var(--gold)] font-bold">GOVERNANCE</span>
            <span className="text-white text-[0.82rem] font-medium leading-snug">Continuous Teacher Certification</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// ── CHAPTER 2: AFFILIATION OPPORTUNITIES ─────────────────────────────────────

function AffiliationOpportunitiesCard() {
  const pathways = [
    {
      level: "Kindergarten – Year 8",
      title: "Foundational & Broad-Based",
      desc: "Comprehensive early and middle years education establishing inquiry-based learning, literacy, mathematics, and critical scientific thinking.",
      badge: "K – 8",
    },
    {
      level: "Years 9 – 10",
      title: "Secondary Preparation",
      desc: "Structured secondary education rigorous academic transition preparing students for senior secondary courses and global subject electives.",
      badge: "YEARS 9–10",
    },
    {
      level: "Years 11 – 12 (WACE)",
      title: "Senior Secondary & ATAR",
      desc: "Courses leading to the Western Australian Certificate of Education (WACE), recognized globally by top universities worldwide.",
      badge: "WACE CERTIFIED",
    },
  ];

  return (
    <GlassCard>
      <SectionEyebrow>01 · AFFILIATION OPPORTUNITIES</SectionEyebrow>
      <SectionTitle main="An Established Education Framework." accent="New Possibilities for Schools." />

      <p
        className="text-[#E2D9EC] mb-3.5"
        style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(0.82rem, 1.1vw, 0.92rem)", lineHeight: 1.5 }}
      >
        Eligible schools may explore the introduction of Western Australian Curriculum through existing campuses, new
        institutions or senior secondary programme expansion.
      </p>

      {/* 3 Pathway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {pathways.map((p) => (
          <div
            key={p.level}
            className="p-3.5 sm:p-4 rounded-xl flex flex-col justify-between"
            style={{
              background: "rgba(110, 48, 143, 0.16)",
              border: "1px solid rgba(223, 190, 122, 0.28)",
            }}
          >
            <div>
              <span
                className="inline-block px-2 py-0.5 rounded-full text-[0.58rem] font-bold tracking-[0.15em] mb-2"
                style={{ background: "rgba(223,190,122,0.18)", color: "#DFBE7A", border: "1px solid rgba(223,190,122,0.4)" }}
              >
                {p.badge}
              </span>
              <h3 className="text-white text-[1rem] font-semibold mb-0.5" style={{ fontFamily: "var(--font-serif)" }}>
                {p.level}
              </h3>
              <p className="text-[var(--gold)] text-[0.72rem] tracking-wider uppercase font-semibold mb-2">
                {p.title}
              </p>
              <p className="text-[#D8CEE3] text-[0.8rem] leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* AUSMAT Note */}
      <div
        className="mt-3 p-2.5 rounded-lg flex items-center gap-2.5"
        style={{ background: "rgba(223, 190, 122, 0.08)", border: "1px solid rgba(223, 190, 122, 0.3)" }}
      >
        <span className="text-[1.1rem]">✨</span>
        <p className="text-[0.8rem] text-[#F3EAF8] leading-snug">
          <strong className="text-[var(--gold)]">AUSMAT</strong> may be considered as a future programme option, subject
          to the relevant approvals and launch arrangements.
        </p>
      </div>
    </GlassCard>
  );
}

// ── CHAPTER 3: THE 5-STEP AFFILIATION PROCESS ────────────────────────────────

function AffiliationProcessCard() {
  const steps = [
    {
      num: "01",
      title: "Initial Consultation",
      desc: "School engages with WAEN to discuss its institutional profile, proposed programmes and readiness.",
    },
    {
      num: "02",
      title: "Expression of Interest",
      desc: "WAEN assists school in preparing & submitting formal EOI and supporting info to SCSA.",
    },
    {
      num: "03",
      title: "Institutional Evaluation",
      desc: "SCSA reviews application & conducts virtual facility assessment of academic and physical infrastructure.",
    },
    {
      num: "04",
      title: "Approval & Licensing",
      desc: "Following evaluation, application proceeds through SCSA approval and formal licensing agreement.",
    },
    {
      num: "05",
      title: "Academic Onboarding",
      desc: "School leadership, coordinators & teachers undertake SCSA onboarding & professional learning.",
    },
  ];

  return (
    <GlassCard>
      <SectionEyebrow>02 · THE AFFILIATION PROCESS</SectionEyebrow>
      <SectionTitle main="A Structured Journey from Initial Enquiry to" accent="Authorization." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mt-3">
        {steps.map((s) => (
          <div
            key={s.num}
            className="p-3 rounded-lg flex flex-col justify-between"
            style={{
              background: "rgba(110, 48, 143, 0.14)",
              border: "1px solid rgba(223, 190, 122, 0.22)",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.25rem",
                  fontWeight: 300,
                  color: "#DFBE7A",
                  lineHeight: 1,
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                {s.num}
              </span>
              <h4 className="text-white font-semibold text-[0.84rem] mb-1.5 leading-snug">{s.title}</h4>
              <p className="text-[#D3C7DE] text-[0.74rem] leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

// ── CHAPTER 4: IMPLEMENTATION & ACADEMIC SUPPORT (COMPACT & BALANCED) ────────

function AcademicSupportCard() {
  return (
    <GlassCard>
      <SectionEyebrow>IMPLEMENTATION AND ACADEMIC SUPPORT</SectionEyebrow>
      <SectionTitle main="Institutional Coordination. Professional Learning." accent="Academic Standards." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
        <div
          className="p-3.5 sm:p-4 rounded-xl flex flex-col justify-between"
          style={{
            background: "rgba(110, 48, 143, 0.18)",
            border: "1px solid rgba(223, 190, 122, 0.3)",
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--gold)]" />
              <h3 className="text-white text-[1.08rem] font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
                WAEN Pakistan
              </h3>
            </div>
            <p className="text-[#E2D9EC] text-[0.84rem] leading-relaxed mb-2.5">
              <strong className="text-white">WAEN Pakistan</strong> facilitates initial institutional engagement,
              application coordination, school establishment readiness audits, and administrative governance alignment.
            </p>
            <ul className="text-[#D3C7DE] text-[0.76rem] space-y-1 list-disc list-inside">
              <li>Comprehensive Institutional Diagnostics</li>
              <li>Readiness Audits &amp; Infrastructure Guidance</li>
              <li>Facilitated SCSA Application Progression</li>
            </ul>
          </div>
        </div>

        <div
          className="p-3.5 sm:p-4 rounded-xl flex flex-col justify-between"
          style={{
            background: "rgba(110, 48, 143, 0.18)",
            border: "1px solid rgba(223, 190, 122, 0.3)",
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--lavender)]" />
              <h3 className="text-white text-[1.08rem] font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
                SCSA International
              </h3>
            </div>
            <p className="text-[#E2D9EC] text-[0.84rem] leading-relaxed mb-2.5">
              <strong className="text-white">SCSA International</strong> provides official programme onboarding,
              curriculum syllabi guidance, moderation, and professional learning through designated platforms.
            </p>
            <ul className="text-[#D3C7DE] text-[0.76rem] space-y-1 list-disc list-inside">
              <li>Official Syllabus Portals &amp; Assessment Outlines</li>
              <li>Teacher Training &amp; External Moderation</li>
              <li>Standardized Western Australian Grading Rigour</li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="mt-3 p-2.5 rounded-lg text-center"
        style={{ background: "rgba(110, 48, 143, 0.14)", border: "1px solid rgba(223, 190, 122, 0.2)" }}
      >
        <p className="text-[#F3EAF8] text-[0.8rem] leading-relaxed">
          This coordinated approach helps schools prepare their leadership, teaching teams and academic systems for
          successful Western Australian Curriculum delivery.
        </p>
      </div>
    </GlassCard>
  );
}

// ── CHAPTER 5: OUR SCHOOL NETWORK ────────────────────────────────────────────

function SchoolNetworkCard() {
  const schools = [
    {
      name: "Roots IVY International Schools",
      program: "Offering Year 9 & 10",
      campuses: ["H-8 Campus — Islamabad", "DHA Phase 5 Campus — Lahore", "Faisalabad Campus — Faisalabad"],
      desc: "Part of WAEN's expanding institutional network across three major educational centres in Pakistan.",
    },
    {
      name: "Roots International Schools & Colleges",
      program: "Offering Year 9 & 10",
      campuses: ["Wellington Campus — Islamabad", "Richmond Campus — Islamabad", "EME Campus — Lahore"],
      desc: "Extending Western Australian Curriculum opportunities across premier campuses in Islamabad and Lahore.",
    },
    {
      name: "Let's Think Learning System",
      program: "Year 10 & Senior Secondary WACE",
      campuses: ["Gujranwala Campus"],
      desc: "Introducing Western Australian Curriculum for Year 10 and Senior Secondary pathway through WACE.",
    },
  ];

  return (
    <GlassCard>
      <SectionEyebrow>03 · OUR SCHOOL NETWORK</SectionEyebrow>
      <SectionTitle main="Connecting Leading Schools with" accent="Western Australian Curriculum." />

      <p
        className="text-[#E2D9EC] mb-3"
        style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(0.82rem, 1.1vw, 0.92rem)", lineHeight: 1.5 }}
      >
        WAEN is building a prestigious network of educational institutions in Pakistan committed to introducing Western
        Australian education and expanding internationally recognised learning pathways.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {schools.map((sch) => (
          <div
            key={sch.name}
            className="p-3.5 sm:p-4 rounded-xl flex flex-col justify-between"
            style={{
              background: "rgba(110, 48, 143, 0.16)",
              border: "1px solid rgba(223, 190, 122, 0.26)",
            }}
          >
            <div>
              <span className="text-[0.58rem] font-bold tracking-[0.18em] text-[var(--gold)] uppercase block mb-1">
                {sch.program}
              </span>
              <h3 className="text-white text-[1rem] font-semibold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                {sch.name}
              </h3>
              <div className="mb-2">
                <span className="text-[0.66rem] uppercase tracking-wider text-[#A78BFA] font-semibold block mb-0.5">
                  Campuses
                </span>
                <ul className="text-[#D8CEE3] text-[0.76rem] space-y-0.5">
                  {sch.campuses.map((c) => (
                    <li key={c} className="flex items-center gap-1.5">
                      <span className="text-[var(--gold)]">▸</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[#BFAECF] text-[0.74rem] leading-relaxed">{sch.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

// ── CHAPTER 6: EXPRESSION OF INTEREST FORM (SPACIOUS & LUXURY) ─────────────

export function EOIFormCard() {
  const [selectedProgrammes, setSelectedProgrammes] = useState<string[]>([
    "Years 9–10",
    "Years 11–12 (WACE)",
  ]);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const programmes = ["Kindergarten–Year 8", "Years 9–10", "Years 11–12 (WACE)"] as const;

  function toggleProg(p: string) {
    setSelectedProgrammes((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
    setStatus("");
  }

  function handleDownloadDraft() {
    const form = document.getElementById("eoi-cinematic-form") as HTMLFormElement | null;
    const fd = form ? new FormData(form) : new FormData();

    const draft = {
      notice: "LOCAL DRAFT ONLY — Prepared via WAEN Cinematic Portal.",
      schoolName: fd.get("schoolName") || "Not Specified",
      level: fd.get("level") || "Not Specified",
      city: fd.get("city") || "Not Specified",
      contactName: fd.get("contactName") || "Not Specified",
      email: fd.get("email") || "Not Specified",
      phone: fd.get("phone") || "Not Specified",
      programmes: selectedProgrammes,
      officialPortal: "https://waen.com.au/eoi-form/",
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `WAEN_EOI_Draft_${String(draft.schoolName).replace(/\s+/g, "_")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setStatus("Local EOI draft downloaded! You can also submit directly using the Submit button.");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedProgrammes.length === 0) {
      setStatus("Please select at least one Programme of Interest.");
      return;
    }

    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);

    setSubmitting(true);
    setStatus("");

    const schoolName = fd.get("schoolName") || "Not Specified";
    const level = fd.get("level") || "Not Specified";
    const city = fd.get("city") || "Not Specified";
    const contactName = fd.get("contactName") || "Not Specified";
    const email = fd.get("email") || "Not Specified";
    const phone = fd.get("phone") || "Not Specified";

    const emailSubject = `WAEN School Expression of Interest - ${schoolName}`;
    const emailBody = [
      `School / Institution Name: ${schoolName}`,
      `School Level: ${level}`,
      `City: ${city}`,
      `Contact Person: ${contactName}`,
      `Official Email: ${email}`,
      `Contact Phone: ${phone}`,
      `Programmes of Interest: ${selectedProgrammes.join(", ")}`,
      `Submitted via: WAEN For Schools Cinematic Portal`,
      `Timestamp: ${new Date().toLocaleString()}`,
    ].join("\n\n");

    setTimeout(() => {
      window.location.href = `mailto:info@waen.com.au?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(emailBody)}`;
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  }

  return (
    <div
      className="glass-panel pointer-events-auto w-full relative overflow-hidden text-left"
      style={{
        borderRadius: "18px",
        background: "linear-gradient(145deg, rgba(32, 14, 46, 0.96) 0%, rgba(16, 7, 26, 0.98) 60%, rgba(26, 10, 38, 0.96) 100%)",
        border: "1px solid rgba(223, 190, 122, 0.38)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.85), 0 0 40px rgba(110,48,143,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        padding: "clamp(12px, 1.8vw, 18px) clamp(16px, 2.4vw, 26px)",
      }}
    >
      {/* Ambient background glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse 65% 55% at 10% 20%, rgba(223,190,122,0.12) 0%, transparent 70%), radial-gradient(ellipse 55% 65% at 90% 85%, rgba(126,34,206,0.16) 0%, transparent 75%)",
        }}
      />

      <div className="relative z-10 flex flex-col">
        <SectionEyebrow>BEGIN YOUR SCHOOL'S AFFILIATION JOURNEY</SectionEyebrow>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 300,
            fontSize: "clamp(1.1rem, 1.55vw, 1.38rem)",
            color: "#ffffff",
            lineHeight: 1.15,
            margin: "0 0 3px 0",
          }}
        >
          Expression of <em className="italic text-[var(--gold)] font-light">Interest.</em>
        </h2>

        <p
          className="text-[#D3C7DE] mb-2"
          style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(0.74rem, 0.95vw, 0.82rem)", lineHeight: 1.4 }}
        >
          Schools interested in exploring Western Australian Curriculum programmes can prepare their information below.
        </p>

        {submitted && (
          <div
            className="p-3.5 rounded-xl flex flex-col gap-2 text-left mb-2.5 animate-fade-in"
            style={{
              background: "rgba(34, 197, 94, 0.14)",
              border: "1.5px solid rgba(34, 197, 94, 0.45)",
              boxShadow: "0 8px 24px rgba(34,197,94,0.18)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[rgba(34,197,94,0.25)] border border-[rgba(34,197,94,0.5)] flex items-center justify-center text-green-400 text-[1rem] font-bold shrink-0">
                ✓
              </span>
              <div>
                <h4 className="text-white text-[0.88rem] font-semibold">
                  Your email is ready to send
                </h4>
                <p className="text-[#D1FAE5] text-[0.74rem]">
                  Your email app should have opened with a prepared message to info@waen.com.au. Please review it and press send.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[rgba(34,197,94,0.25)]">
              <button
                type="button"
                onClick={handleDownloadDraft}
                className="px-3 py-1 rounded-lg font-semibold text-[0.74rem] text-white cursor-pointer"
                style={{
                  background: "rgba(110, 48, 143, 0.6)",
                  border: "1px solid rgba(223, 190, 122, 0.4)",
                }}
              >
                Download a Copy
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[0.74rem] text-[var(--gold)] hover:underline cursor-pointer ml-auto font-medium"
              >
                Dismiss Notice ✕
              </button>
            </div>
          </div>
        )}

        <form id="eoi-cinematic-form" onSubmit={handleSubmit} className="flex flex-col gap-2 sm:gap-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                SCHOOL / INSTITUTION NAME
              </label>
              <input
                name="schoolName"
                type="text"
                required
                placeholder="e.g. Islamabad Grammar School"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                SCHOOL LEVEL
              </label>
              <select
                name="level"
                required
                defaultValue="Secondary / Senior Secondary"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "#221132",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              >
                <option value="Kindergarten / Primary">Kindergarten / Primary</option>
                <option value="Middle School">Middle School</option>
                <option value="Secondary School">Secondary School</option>
                <option value="Secondary / Senior Secondary">Secondary / Senior Secondary</option>
                <option value="Multiple Levels">Multiple Levels</option>
              </select>
            </div>

            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                CITY
              </label>
              <input
                name="city"
                type="text"
                required
                placeholder="e.g. Islamabad, Lahore, Karachi"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                CONTACT PERSON FULL NAME
              </label>
              <input
                name="contactName"
                type="text"
                required
                placeholder="Principal / Director Name"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                OFFICIAL EMAIL ADDRESS
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="principal@school.edu.pk"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-0.5">
                CONTACT PHONE / MOBILE
              </label>
              <input
                name="phone"
                type="tel"
                required
                placeholder="+92 300 0000000"
                className="w-full px-3 py-1.5 rounded-xl text-white text-[0.82rem] transition-all"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(223,190,122,0.35)",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Programmes Selection */}
          <div className="pt-0.5">
            <label className="text-[0.62rem] uppercase tracking-wider text-[#DFBE7A] font-semibold block mb-1">
              PROGRAMMES OF INTEREST
            </label>
            <div className="flex flex-wrap gap-2">
              {programmes.map((p) => {
                const active = selectedProgrammes.includes(p);
                return (
                  <button
                    type="button"
                    key={p}
                    onClick={() => toggleProg(p)}
                    className="px-3 py-1 rounded-lg text-[0.74rem] font-medium transition-all cursor-pointer"
                    style={{
                      background: active ? "rgba(223, 190, 122, 0.25)" : "rgba(255, 255, 255, 0.05)",
                      border: active ? "1.5px solid #DFBE7A" : "1px solid rgba(255, 255, 255, 0.16)",
                      color: active ? "#ffffff" : "#D3C7DE",
                      boxShadow: active ? "0 4px 14px rgba(223,190,122,0.25)" : "none",
                    }}
                  >
                    {active ? "✓ " : "+ "} {p}
                  </button>
                );
              })}
            </div>
          </div>

          {status && (
            <p className="text-[0.76rem] text-[#DFBE7A] p-2 rounded-xl bg-[rgba(223,190,122,0.12)] border border-[rgba(223,190,122,0.35)]">
              {status}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
            {/* PRIMARY SUBMIT BUTTON - HIGH VISIBILITY GOLD */}
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 rounded-xl font-bold text-[0.84rem] tracking-wide transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
              style={{
                background: "linear-gradient(135deg, #DFBE7A 0%, #D4AF37 100%)",
                color: "#200E2E",
                boxShadow: "0 6px 20px rgba(223,190,122,0.45)",
                border: "none",
              }}
            >
              <span>{submitting ? "Submitting..." : "Submit Expression of Interest"}</span>
              <span className="text-[1rem] font-black">→</span>
            </button>

            {/* DOWNLOAD DRAFT BUTTON */}
            <button
              type="button"
              onClick={handleDownloadDraft}
              className="px-3.5 py-2 rounded-xl font-semibold text-[0.78rem] transition-colors cursor-pointer text-white"
              style={{
                background: "rgba(110, 48, 143, 0.45)",
                border: "1px solid rgba(223, 190, 122, 0.35)",
              }}
            >
              Download Local Draft
            </button>

            <a
              href="https://waen.com.au/eoi-form/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl font-medium text-[0.76rem] transition-colors"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#E2D9EC",
              }}
            >
              Official Portal ↗
            </a>

            <a
              href="https://waen.com.au/contact-us/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.76rem] text-[var(--gold)] hover:underline ml-auto font-medium"
            >
              Contact Support ↗
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

function EOITeaserCard() {
  return (
    <div
      className="glass-panel pointer-events-auto w-full relative overflow-hidden text-center"
      style={{
        borderRadius: "22px",
        background: "linear-gradient(145deg, rgba(32, 14, 46, 0.96) 0%, rgba(16, 7, 26, 0.98) 60%, rgba(26, 10, 38, 0.96) 100%)",
        border: "1px solid rgba(223, 190, 122, 0.38)",
        boxShadow: "0 20px 50px rgba(0,0,0,0.85), 0 0 40px rgba(110,48,143,0.3)",
        padding: "clamp(28px, 5vw, 56px) clamp(20px, 4vw, 48px)",
      }}
    >
      <div className="flex flex-col items-center">
        <SectionEyebrow>BEGIN YOUR SCHOOL'S AFFILIATION JOURNEY</SectionEyebrow>
        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 300,
            fontSize: "clamp(2rem, 4.4vw, 3.4rem)",
            color: "#ffffff",
            lineHeight: 1.1,
            margin: "6px 0 14px",
          }}
        >
          Expression of <em className="italic text-[var(--gold)] font-light">Interest.</em>
        </h2>
        <p className="text-[#D3C7DE]" style={{ maxWidth: "560px", fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)", lineHeight: 1.65, margin: "0 0 28px" }}>
          Schools interested in exploring Western Australian Curriculum programmes can prepare their information.
        </p>
        <Link
          to="/for-schools/eoi/"
          className="inline-flex items-center gap-3 rounded-full font-bold tracking-wide transition-all hover:scale-105 active:scale-95"
          style={{
            padding: "16px 36px",
            fontSize: "1rem",
            background: "linear-gradient(135deg, #DFBE7A 0%, #D4AF37 100%)",
            color: "#200E2E",
            textDecoration: "none",
            boxShadow: "0 10px 30px rgba(223,190,122,0.45)",
          }}
        >
          Click to Know More <span className="font-black">→</span>
        </Link>
      </div>
    </div>
  );
}

// ── BUILD PANELS LIST ────────────────────────────────────────────────────────

function buildPanels(): Panel[] {
  return [
    {
      id: "hero",
      start: 0.0,
      end: 0.10,
      align: "center",
      valign: "center",
      staticStart: true,
      content: <Hero />,
    },
    {
      id: "framework",
      start: 0.12,
      end: 0.25,
      align: "center",
      valign: "center",
      maxWidth: "min(880px, 94vw)",
      content: <StatutoryFrameworkCard />,
    },
    {
      id: "opportunities",
      start: 0.27,
      end: 0.42,
      align: "center",
      valign: "center",
      maxWidth: "min(940px, 95vw)",
      content: <AffiliationOpportunitiesCard />,
    },
    {
      id: "process",
      start: 0.44,
      end: 0.60,
      align: "center",
      valign: "center",
      maxWidth: "min(980px, 96vw)",
      content: <AffiliationProcessCard />,
    },
    {
      id: "support",
      start: 0.62,
      end: 0.75,
      align: "center",
      valign: "center",
      maxWidth: "min(900px, 94vw)",
      content: <AcademicSupportCard />,
    },
    {
      id: "network",
      start: 0.77,
      end: 0.89,
      align: "center",
      valign: "center",
      maxWidth: "min(940px, 95vw)",
      content: <SchoolNetworkCard />,
    },
    {
      id: "eoi",
      start: 0.91,
      end: 1.0,
      align: "center",
      valign: "center",
      staticEnd: true,
      maxWidth: "min(960px, 92vw)",
      content: <EOITeaserCard />,
    },
  ];
}

export default function ScrollContent() {
  const panels = useMemo(() => buildPanels(), []);

  return (
    <>
      <ScrollIndicator />
      {panels.map((p) => (
        <ScenePanel key={p.id} panel={p} />
      ))}
    </>
  );
}
