import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { 
  GitFork, 
  BookOpen, 
  GraduationCap, 
  Building2, 
  Stethoscope, 
  Cog, 
  Code, 
  Briefcase, 
  Globe, 
  ArrowRight, 
  ShieldCheck, 
  Compass,
  CheckCircle2,
  CalendarCheck
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../../controllers/motion";
import { PARENTS_CONTENT } from "../../../models/opportunitiesContent";
import OpportunitiesHeader from "./OpportunitiesHeader";

export default function ParentsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const branchingRef = useRef<HTMLDivElement>(null);

  // GSAP Animations
  useGSAP(
    () => {
      if (!containerRef.current) return;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      // Animate Section Entrances
      const sections = gsap.utils.toArray<HTMLElement>(".parent-section");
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

  const { hero, section1, section2, section3, section4, cta } = PARENTS_CONTENT;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#FAF9FE] text-[#1c162e]">
      {/* Sub-Navigation for Opportunities */}
      <OpportunitiesHeader />

      {/* Floating Side Progress Rail (Desktop) */}
      <aside
        className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-purple-200/60 bg-white/80 p-2 shadow-lg backdrop-blur-md lg:flex"
        aria-label="Section Navigation"
      >
        {["p-hero", "p-01", "p-02", "p-03", "p-04", "p-cta"].map((id, idx) => (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center justify-end gap-2 text-[11px] font-bold text-gray-400 hover:text-purple-600"
            title={`Jump to section ${idx === 0 ? "Top" : `0${idx}`}`}
          >
            <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {idx === 0 ? "Start" : `0${idx}`}
            </span>
            <span className="h-2.5 w-2.5 rounded-full border border-purple-300 bg-white transition-all duration-200 group-hover:scale-125 group-hover:bg-[#6b38fb]" />
          </a>
        ))}
      </aside>

      {/* ========================================================================= */}
      {/* P0 — HERO: International Education. Opportunities at Home and Abroad.     */}
      {/* ========================================================================= */}
      <section
        id="p-hero"
        className="parent-section relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left 55%: Editorial Headline and Verbatim Copy */}
            <div className="lg:col-span-7">
              <div className="reveal-item inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#6b38fb]" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#4c1d95]">
                  OPPORTUNITIES FOR PARENTS
                </span>
              </div>

              <h1
                className="reveal-item mt-5 text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl leading-[1.08] pb-1"
                style={{
                  background: "linear-gradient(135deg, #2d1654 0%, #582C83 55%, #7c3aed 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {hero.headline}
              </h1>

              <div className="reveal-item mt-6 space-y-4 text-base sm:text-lg font-medium leading-relaxed text-[#4d485e]">
                {hero.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="reveal-item mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#p-01"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6b38fb] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-purple-500/25 transition-transform hover:-translate-y-0.5 hover:bg-[#5b2cd9]"
                >
                  <span>Explore Year 10 Options</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/certification-and-recognition-in-pakistan/"
                  className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-6 py-3.5 text-sm font-bold text-purple-900 transition-colors hover:bg-purple-50"
                >
                  <ShieldCheck className="h-4 w-4 text-[#6b38fb]" />
                  <span>IBCC Equivalence</span>
                </Link>
              </div>
            </div>

            {/* Right 45%: Photographic Composite with Layered Depth */}
            <div className="reveal-item lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-purple-500/20 via-pink-400/10 to-indigo-500/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl">
                  <img
                    src="/assets/atmosphere-study.webp"
                    alt="International education study environment"
                    className="h-[360px] sm:h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b0c36]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-purple-200">
                      Structured Pathway
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white/90">
                      Connecting foundational learning to senior secondary excellence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* VISUAL SHOWCASE — Campus Life & Global Recognition                        */}
      {/* ========================================================================= */}
      <section className="parent-section relative py-12 sm:py-16 bg-white/70 border-y border-purple-100/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-item grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                src: "/gallery/waen-students.webp",
                badge: "Student Life",
                title: "Collaborative Learning",
                desc: "Engaged cohorts preparing for global university admissions.",
              },
              {
                src: "/gallery/waen-classroom.webp",
                badge: "Academic Rigour",
                title: "Modern Classrooms",
                desc: "Interactive Year 11 & 12 instruction aligned with SCSA standards.",
              },
              {
                src: "/gallery/waen-campus.webp",
                badge: "Campus Environment",
                title: "Dedicated Facilities",
                desc: "Purpose-built spaces supporting focus, enquiry, and growth.",
              },
              {
                src: "/waen-global-network-map.jpg",
                badge: "Global Reach",
                title: "Worldwide Pathways",
                desc: "Recognised by leading universities in Australia, UK, US, and Pakistan.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm hover:shadow-xl hover:shadow-purple-900/10 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b0c36]/75 via-[#1b0c36]/15 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#582C83] shadow-sm">
                    {item.badge}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-extrabold text-[#1a122e]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5e5673]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* P1 — 01 AFTER YEAR 10 — OPTIONS IN PAKISTAN (Signature Branching Scene)  */}
      {/* ========================================================================= */}
      <section
        id="p-01"
        ref={branchingRef}
        className="parent-section relative border-t border-purple-100/60 bg-white/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header & Subtitle */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="reveal-item inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-black text-[#6b38fb]">
              {section1.number}
            </span>
            <h2 className="reveal-item mt-3 text-2xl sm:text-4xl font-black text-[#1a122e]">
              {section1.title}
            </h2>
            <p className="reveal-item mt-2 text-base sm:text-lg font-bold text-[#6b38fb]">
              {section1.subtitle}
            </p>
            <p className="reveal-item mt-4 text-sm sm:text-base font-medium leading-relaxed text-[#4d485e]">
              {section1.intro}
            </p>
          </div>

          {/* Root Node: After Year 10 */}
          <div className="reveal-item mt-12 flex flex-col items-center">
            <div className="flex items-center gap-3 rounded-2xl border border-purple-200/90 bg-white px-6 py-3.5 shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-[#6b38fb]">
                <GitFork className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  DECISION NODE
                </span>
                <div className="text-sm font-black text-[#1a122e]">
                  Completed Western Australian Year 10
                </div>
              </div>
            </div>

            {/* Connecting SVG Branching Lines */}
            <svg
              className="h-12 w-full max-w-2xl overflow-visible text-purple-300 hidden sm:block"
              viewBox="0 0 600 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M300 0 V16" strokeDasharray="4 4" />
              <path d="M100 48 V32 C100 24 160 16 300 16 C440 16 500 24 500 32 V48" />
              <path d="M300 16 V48" />
            </svg>
          </div>

          {/* Lead Sentence */}
          <div className="reveal-item text-center mt-3 mb-6">
            <span className="text-xs sm:text-sm font-bold text-gray-600 bg-purple-50/80 px-4 py-1.5 rounded-full border border-purple-100">
              {section1.leadSentence}
            </span>
          </div>

          {/* The 3 Options Cards */}
          <div className="grid gap-6 sm:grid-cols-3 max-w-6xl mx-auto">
            {section1.options.map((opt, idx) => {
              const icons = [BookOpen, GraduationCap, Building2];
              const Icon = icons[idx] || BookOpen;

              return (
                <div
                  key={idx}
                  className="reveal-item group relative flex flex-col rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-purple-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-[#6b38fb] mb-4 transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black text-[#1a122e] mb-2 leading-tight">
                    {opt.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-[#554f68]">
                    {opt.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Concluding Sentence */}
          <div className="reveal-item mt-10 rounded-2xl border border-purple-100/90 bg-purple-50/60 p-4 text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold text-[#401b7a]">
              {section1.conclusion}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* P2 — 02 AFTER WACE — HIGHER EDUCATION IN PAKISTAN                         */}
      {/* ========================================================================= */}
      <section
        id="p-02"
        className="parent-section relative bg-[#FAF9FE] py-20 sm:py-28 border-t border-purple-100/60"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="reveal-item inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-black text-[#6b38fb]">
              {section2.number}
            </span>
            <h2 className="reveal-item mt-3 text-2xl sm:text-4xl font-black text-[#1a122e]">
              {section2.title}
            </h2>
            <p className="reveal-item mt-2 text-base sm:text-lg font-bold text-[#6b38fb]">
              {section2.subtitle}
            </p>
            <p className="reveal-item mt-4 text-sm sm:text-base font-medium leading-relaxed text-[#4d485e]">
              {section2.intro}
            </p>
            <p className="reveal-item mt-2 text-xs sm:text-sm font-bold text-gray-600">
              {section2.fieldsIntro}
            </p>
          </div>

          {/* 4 Fields Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {section2.fields.map((f, i) => {
              const fieldIcons = [Stethoscope, Cog, Code, Briefcase];
              const FIcon = fieldIcons[i] || Briefcase;

              return (
                <div
                  key={i}
                  className="reveal-item rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-[#6b38fb] mb-4">
                    <FIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-black text-[#1a122e] mb-1.5">
                    {f.field}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#554f68]">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Qualifier Note */}
          <div className="reveal-item mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 max-w-4xl">
            <ShieldCheck className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
              {section2.qualifier}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* P3 — 03 OPPORTUNITIES BEYOND PAKISTAN                                     */}
      {/* ========================================================================= */}
      <section
        id="p-03"
        className="parent-section relative border-t border-purple-100/60 bg-white/80 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="reveal-item inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-black text-[#6b38fb]">
                {section3.number}
              </span>
              <h2 className="reveal-item mt-3 text-2xl sm:text-4xl font-black text-[#1a122e]">
                {section3.title}
              </h2>
              <p className="reveal-item mt-2 text-base sm:text-lg font-bold text-[#6b38fb]">
                {section3.subtitle}
              </p>

              <div className="reveal-item mt-6 space-y-4">
                {section3.paragraphs.map((p, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-2xl bg-purple-50/50 p-4 border border-purple-100">
                    <CheckCircle2 className="h-5 w-5 text-[#6b38fb] shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#3b344e]">
                      {p}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-item lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-gradient-to-br from-purple-900 to-indigo-950 p-8 text-white shadow-2xl">
                <Globe className="h-12 w-12 text-purple-300 mb-6 opacity-80" />
                <h3 className="text-xl font-black mb-3">Global Academic Horizons</h3>
                <p className="text-xs sm:text-sm text-purple-100 leading-relaxed font-medium">
                  Western Australian educational credentials open pathways to prestigious international universities in Australia, the UK, North America, and across the globe.
                </p>
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-bold text-purple-200">
                  <span>ATAR Selection Validated</span>
                  <span>International Mobility</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* P4 — 04 MAKING INFORMED EDUCATION DECISIONS                               */}
      {/* ========================================================================= */}
      <section
        id="p-04"
        className="parent-section relative border-t border-purple-100/60 bg-[#FAF9FE] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="reveal-item inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-black text-[#6b38fb]">
                {section4.number}
              </span>
              <h2 className="reveal-item mt-3 text-2xl sm:text-4xl font-black text-[#1a122e]">
                {section4.title}
              </h2>
              <p className="reveal-item mt-2 text-base sm:text-lg font-bold text-[#6b38fb]">
                {section4.subtitle}
              </p>
            </div>

            <div className="reveal-item lg:col-span-7 space-y-4">
              {section4.paragraphs.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm"
                >
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#3b344e]">
                    {p}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* P5 — PARENTS' FINAL CTA                                                   */}
      {/* ========================================================================= */}
      <section
        id="p-cta"
        className="parent-section relative overflow-hidden bg-gradient-to-b from-white to-[#F4EEFF] py-20 sm:py-28 border-t border-purple-100"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="reveal-item text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#1a122e]">
            {cta.headline}
          </h2>
          <p className="reveal-item mx-auto mt-4 max-w-2xl text-base sm:text-lg font-medium text-[#554f68]">
            {cta.description}
          </p>

          <div className="reveal-item mt-8 flex flex-wrap items-center justify-center gap-4">
            {cta.buttons.map((btn, i) => (
              <Link
                key={i}
                to={btn.href}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold shadow-md transition-all duration-200 ${
                  i === 0
                    ? "bg-[#6b38fb] text-white hover:bg-[#5b2cd9] hover:shadow-lg shadow-purple-500/25"
                    : "border border-purple-200 bg-white text-purple-900 hover:bg-purple-50"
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

