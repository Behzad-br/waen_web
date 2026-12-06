import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  Cpu,
  Code2,
  Briefcase,
  Globe2,
  Award,
  Sparkles,
  BookOpen,
  Landmark,
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { STUDENTS_CONTENT } from "../../../models/opportunitiesContent";
import OpportunitiesHeader from "./OpportunitiesHeader";

export default function StudentsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPathway, setSelectedPathway] = useState<number>(0);

  const { hero, section1, section2, section3, section4, section5, cta } = STUDENTS_CONTENT;

  // Pathway icons mapping
  const pathwayIcons = [Stethoscope, Cpu, Code2, Briefcase];

  // GSAP Animations
  useGSAP(
    () => {
      if (!containerRef.current) return;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      // Animate Section Entrances
      const sections = gsap.utils.toArray<HTMLElement>(".student-section");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec.querySelectorAll(".reveal-item"),
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#FAF9FE] text-[#1c162e]">
      {/* Sub-Navigation for Opportunities */}
      <OpportunitiesHeader />

      {/* Floating Side Progress Rail (Desktop) */}
      <aside
        className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-purple-200/60 bg-white/80 p-2 shadow-lg backdrop-blur-md lg:flex"
        aria-label="Section Navigation"
      >
        {["s-hero", "s-01", "s-02", "s-03", "s-04", "s-05", "s-cta"].map((id, idx) => (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center justify-end gap-2 text-[11px] font-bold text-gray-400 hover:text-purple-600"
            title={`Jump to section ${idx === 0 ? "Top" : `0${idx}`}`}
          >
            <span className="hidden rounded bg-purple-900 px-1.5 py-0.5 text-[10px] text-white opacity-0 transition-opacity group-hover:block group-hover:opacity-100">
              {idx === 0 ? "Hero" : `0${idx}`}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-purple-300 transition-all group-hover:scale-125 group-hover:bg-purple-600" />
          </a>
        ))}
      </aside>

      {/* ── S0 HERO: "Your Subjects. Your Qualification. Your Future." ── */}
      <header
        id="s-hero"
        className="student-section relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-purple-200/40 via-indigo-100/30 to-transparent blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="reveal-item mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-800 shadow-sm">
                <Compass className="h-3.5 w-3.5 text-purple-600" />
                <span>FOR STUDENTS</span>
              </div>

              <h1 className="reveal-item text-4xl font-black tracking-tight text-[#160d29] sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
                {hero.headline}
              </h1>

              <div className="reveal-item mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#4b435f]">
                {hero.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="reveal-item mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#s-01"
                  className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-purple-700 hover:shadow-lg"
                >
                  <span>Explore Academic Options</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/opportunities/parents/"
                  className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-5 py-3.5 text-sm font-semibold text-purple-900 shadow-sm transition-all hover:border-purple-300 hover:bg-purple-50/60"
                >
                  <span>View For Parents Guide</span>
                </Link>
              </div>
            </div>

            <div className="reveal-item lg:col-span-5">
              <div className="relative mx-auto max-w-[420px] rounded-3xl border border-white/80 bg-gradient-to-br from-white/90 via-purple-50/50 to-white/70 p-6 shadow-2xl backdrop-blur-xl">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl shadow-inner">
                  <img
                    src="/assets/career-graduates.webp"
                    alt="Students on graduation pathway"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-200">
                      WACE Graduating Excellence
                    </span>
                    <p className="text-sm font-bold leading-snug">
                      Flexible subject streams tailored to international & local aspirations.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-purple-100 bg-white p-3 text-center shadow-sm">
                    <span className="block text-xl font-black text-purple-700">4 Streams</span>
                    <span className="text-[11px] font-semibold text-gray-500">IBCC Verified</span>
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-white p-3 text-center shadow-sm">
                    <span className="block text-xl font-black text-purple-700">Global & Local</span>
                    <span className="text-[11px] font-semibold text-gray-500">Dual Recognition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── S1 SECTION 01: "YOUR OPTIONS AFTER YEAR 10" ── */}
      <section
        id="s-01"
        className="student-section relative border-t border-purple-100/70 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600">
              {section1.number} | {section1.subtitle}
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#160d29] sm:text-4xl">
              {section1.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#4b435f]">
              {section1.intro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {section1.options.map((opt, idx) => (
              <div
                key={opt.title}
                className="reveal-item group relative flex flex-col justify-between rounded-2xl border border-white/90 bg-white/80 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700 font-black text-sm mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[#160d29] group-hover:text-purple-700 transition-colors">
                    {opt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b435f]">
                    {opt.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-purple-600">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Recognised Stream</span>
                </div>
              </div>
            ))}
          </div>

          {/* Locked Note Box */}
          <div className="reveal-item mt-10 rounded-2xl border border-purple-200/80 bg-purple-50/70 p-5 sm:p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-purple-700" />
              <p className="text-sm font-medium leading-relaxed text-[#352554]">
                <strong className="font-bold text-purple-900">Note: </strong>
                {section1.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── S2 SECTION 02: "CHOOSE YOUR WACE PATHWAY" (SIGNATURE SCENE) ── */}
      <section
        id="s-02"
        className="student-section relative bg-gradient-to-b from-[#FAF9FE] via-purple-50/40 to-[#FAF9FE] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600">
              {section2.number} | {section2.subtitle}
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#160d29] sm:text-4xl">
              {section2.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#4b435f]">
              {section2.intro}
            </p>
          </div>

          {/* Interactive Stream Selector Tabs */}
          <div className="reveal-item mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {section2.pathways.map((pw, idx) => {
              const IconComp = pathwayIcons[idx];
              const isSel = selectedPathway === idx;
              return (
                <button
                  key={pw.id}
                  onClick={() => setSelectedPathway(idx)}
                  className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all ${
                    isSel
                      ? "bg-purple-700 text-white shadow-md shadow-purple-500/25 scale-105"
                      : "bg-white text-[#4b435f] hover:bg-purple-100/70 border border-purple-100"
                  }`}
                >
                  <IconComp className="h-4 w-4" />
                  <span>{pw.name}</span>
                </button>
              );
            })}
          </div>

          {/* Featured Pathway Card Deck */}
          <div className="reveal-item mt-8 max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white/90 p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-6">
                <div className="flex items-center gap-4">
                  {React.createElement(pathwayIcons[selectedPathway], {
                    className: "h-10 w-10 text-purple-600 bg-purple-100 p-2 rounded-2xl",
                  })}
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-purple-600">
                      IBCC Equivalence Group 0{selectedPathway + 1}
                    </span>
                    <h3 className="text-2xl font-black text-[#160d29]">
                      {section2.pathways[selectedPathway].name} Pathway
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Prescribed Curriculum</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Course Structure & Focus
                </h4>
                <p className="text-base sm:text-lg leading-relaxed text-[#352554] font-medium">
                  {section2.pathways[selectedPathway].desc}
                </p>
              </div>

              {/* Pathway Details Grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-purple-100 pt-6">
                <div className="rounded-2xl bg-purple-50/70 p-4">
                  <span className="block text-xs font-bold text-purple-700 uppercase">Assessment</span>
                  <span className="text-sm font-semibold text-gray-700 mt-1 block">
                    Continuous school-based + SCSA external examinations
                  </span>
                </div>
                <div className="rounded-2xl bg-purple-50/70 p-4">
                  <span className="block text-xs font-bold text-purple-700 uppercase">Local Outcome</span>
                  <span className="text-sm font-semibold text-gray-700 mt-1 block">
                    IBCC HSSC Equivalence in Pakistan
                  </span>
                </div>
                <div className="rounded-2xl bg-purple-50/70 p-4">
                  <span className="block text-xs font-bold text-purple-700 uppercase">Global Outcome</span>
                  <span className="text-sm font-semibold text-gray-700 mt-1 block">
                    ATAR & Direct International University Admissions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Closing Qualifier Sentence (Verbatim) */}
          <div className="reveal-item mt-8 max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold text-purple-900 bg-purple-100/60 rounded-full py-2.5 px-6 inline-block border border-purple-200/70">
              {section2.closing}
            </p>
          </div>
        </div>
      </section>

      {/* ── S3 SECTION 03: "STUDY AT UNIVERSITIES IN PAKISTAN" ── */}
      <section
        id="s-03"
        className="student-section relative border-t border-purple-100/70 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <span className="reveal-item text-xs font-extrabold uppercase tracking-widest text-purple-600">
                {section3.number} | {section3.subtitle}
              </span>
              <h2 className="reveal-item mt-2 text-3xl font-black tracking-tight text-[#160d29] sm:text-4xl">
                {section3.title}
              </h2>

              <div className="reveal-item mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#4b435f]">
                {section3.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="reveal-item mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold text-purple-800">
                  <Landmark className="h-3.5 w-3.5" />
                  <span>Public & Private Universities</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold text-purple-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>PM&DC / MDCAT Compliance</span>
                </span>
              </div>
            </div>

            <div className="reveal-item lg:col-span-5">
              <div className="relative mx-auto max-w-[420px] rounded-3xl border border-white/80 bg-white/80 p-6 shadow-xl backdrop-blur-md">
                <img
                  src="/assets/career-campus.webp"
                  alt="Pakistani Higher Education Campus"
                  className="h-64 sm:h-72 w-full rounded-2xl object-cover shadow-inner"
                />
                <div className="mt-4 rounded-xl border border-purple-100 bg-purple-50/60 p-4 text-center">
                  <span className="text-xs font-bold text-purple-900 block">
                    Seamless Local Progression
                  </span>
                  <span className="text-xs text-gray-600 mt-1 block">
                    Medicine · Engineering · Computing · Business & Commerce
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── S4 SECTION 04: "STUDY IN AUSTRALIA & INTERNATIONALLY" ── */}
      <section
        id="s-04"
        className="student-section relative bg-[#F7F5FC] border-t border-purple-100/70 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="reveal-item lg:col-span-5 order-2 lg:order-1">
              <div className="relative mx-auto max-w-[420px] rounded-3xl border border-white/80 bg-white/80 p-6 shadow-xl backdrop-blur-md">
                <img
                  src="/assets/atmosphere-study.webp"
                  alt="International Study Destination"
                  className="h-64 sm:h-72 w-full rounded-2xl object-cover shadow-inner"
                />
                <div className="mt-4 flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/60 p-3 px-4">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-purple-700" />
                    <span className="text-xs font-bold text-purple-900">Direct Entry Basis</span>
                  </div>
                  <span className="text-xs font-extrabold text-purple-700">Go8 & Global</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <span className="reveal-item text-xs font-extrabold uppercase tracking-widest text-purple-600">
                {section4.number} | {section4.subtitle}
              </span>
              <h2 className="reveal-item mt-2 text-3xl font-black tracking-tight text-[#160d29] sm:text-4xl">
                {section4.title}
              </h2>

              <div className="reveal-item mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#4b435f]">
                {section4.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── S5 SECTION 05: "SCHOLARSHIPS & FUTURE OPPORTUNITIES" ── */}
      <section
        id="s-05"
        className="student-section relative border-t border-purple-100/70 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600">
              {section5.number} | {section5.subtitle}
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#160d29] sm:text-4xl">
              {section5.title}
            </h2>
          </div>

          <div className="reveal-item mt-10 max-w-4xl mx-auto rounded-3xl border border-purple-200/80 bg-white/90 p-8 sm:p-10 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-4 border-b border-purple-100 pb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  Academic Merit Recognition
                </span>
                <h3 className="text-xl font-black text-[#160d29]">
                  International Scholarship Opportunities
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#352554]">
              {section5.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-purple-100 pt-6">
              <div className="rounded-2xl bg-purple-50/70 p-4">
                <span className="block text-xs font-bold text-purple-700 uppercase">Typical Awards</span>
                <span className="text-sm font-semibold text-gray-700 mt-1 block">
                  Partial fee reductions (15%–25%) up to ~AUD 50,000+ merit awards
                </span>
              </div>
              <div className="rounded-2xl bg-purple-50/70 p-4">
                <span className="block text-xs font-bold text-purple-700 uppercase">Assessment Criteria</span>
                <span className="text-sm font-semibold text-gray-700 mt-1 block">
                  Academic performance in WACE courses & institutional guidelines
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── S6 FINAL CTA: "YOUR FUTURE STARTS WITH THE RIGHT PATHWAY." ── */}
      <section
        id="s-cta"
        className="student-section relative overflow-hidden bg-gradient-to-br from-[#160d29] via-[#231542] to-[#120a22] py-20 text-white lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0 -z-0 opacity-20">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-500 blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-indigo-500 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="reveal-item text-xs font-extrabold uppercase tracking-widest text-purple-300">
            READY TO BEGIN?
          </span>
          <h2 className="reveal-item mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {cta.headline}
          </h2>
          <p className="reveal-item mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-purple-100/90">
            {cta.description}
          </p>

          <div className="reveal-item mt-10 flex flex-wrap items-center justify-center gap-4">
            {cta.buttons.map((btn, idx) => (
              <Link
                key={btn.label}
                to={btn.href}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold transition-all ${
                  idx === 0
                    ? "bg-purple-500 text-white shadow-lg shadow-purple-900/50 hover:bg-purple-400 hover:scale-105"
                    : "border border-purple-300/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                }`}
              >
                <span>{btn.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

