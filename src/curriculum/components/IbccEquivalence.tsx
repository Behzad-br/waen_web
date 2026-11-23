import { useRef, useState } from "react";
import {
  FileBadge,
  CheckCircle2,
  AlertCircle,
  Globe,
  MapPin,
  ArrowRight,
  ShieldAlert,
  GraduationCap,
  Sparkles
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { ibccEquivalenceData } from "../data/curriculumData";

export default function IbccEquivalence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"ssc" | "hssc">("ssc");
  const [selectedPathwayIndex, setSelectedPathwayIndex] = useState<number>(0);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      gsap.fromTo(
        ".ibcc-card-anim",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="ibcc-equivalence"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#F8F5FC] overflow-hidden"
    >
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/70 top-0 left-10" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#DFBE7A]/15 bottom-0 right-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 ibcc-card-anim">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7952C7]/20 text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <FileBadge className="w-3.5 h-3.5 text-[#7952C7]" />
            National Accreditation & Equivalence
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {ibccEquivalenceData.mainHeading}
          </h2>
          <div className="text-base sm:text-lg text-[#605274] leading-relaxed space-y-3">
            {ibccEquivalenceData.intro.split("\n\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Interactive Certificate Stage Tabs */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={() => setActiveTab("ssc")}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "ssc"
                  ? "bg-[#432A73] text-white shadow-lg shadow-[#432A73]/25 scale-105"
                  : "bg-white text-[#605274] hover:bg-[#EDE5FA] border border-[#7952C7]/20"
              }`}
            >
              <FileBadge className="w-4 h-4 text-[#DFBE7A]" />
              <span>Stage 1: Year 10 → SSC Equivalence</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("hssc")}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === "hssc"
                  ? "bg-[#7952C7] text-white shadow-lg shadow-[#7952C7]/25 scale-105"
                  : "bg-white text-[#605274] hover:bg-[#EDE5FA] border border-[#7952C7]/20"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#DFBE7A]" />
              <span>Stage 2: WACE → HSSC Equivalence</span>
            </button>
          </div>
        </div>

        {/* Certificate Display Area with 3D Flip Aesthetics */}
        <div className="max-w-5xl mx-auto mb-16 ibcc-card-anim" style={{ perspective: "1400px" }}>
          {activeTab === "ssc" ? (
            /* Year 10 SSC Equivalence Panel */
            <div className="waen-glass-panel p-8 sm:p-10 rounded-3xl border-2 border-[#7952C7]/30 shadow-2xl bg-white/95">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#7952C7]/15">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7] bg-[#EDE5FA] px-3 py-1 rounded-full">
                    {ibccEquivalenceData.sscSection.stage}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#21182F] mt-2">
                    {ibccEquivalenceData.sscSection.heading}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#EDE5FA] flex items-center justify-center text-[#7952C7] shrink-0">
                  <FileBadge className="w-6 h-6" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#605274] leading-relaxed mb-8">
                {ibccEquivalenceData.sscSection.text}
              </p>

              {/* Dual Cohort Comparison: Studying in Pakistan vs Studying Overseas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Pakistan Cohort */}
                <div className="p-6 rounded-2xl bg-[#F8F5FC] border border-[#7952C7]/20">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-[#7952C7]" />
                    <h4 className="font-bold text-[#21182F] text-base">
                      {ibccEquivalenceData.sscSection.pakistanCohort.label}
                    </h4>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7] bg-white px-2.5 py-0.5 rounded-full border border-[#7952C7]/15 mb-4 inline-block">
                    {ibccEquivalenceData.sscSection.pakistanCohort.count}
                  </span>
                  <ul className="space-y-2 mt-2">
                    {ibccEquivalenceData.sscSection.pakistanCohort.subjects.map((sub, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#432A73] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Overseas Cohort */}
                <div className="p-6 rounded-2xl bg-[#FAF6EC] border border-[#DFBE7A]/40">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="w-4 h-4 text-[#996515]" />
                    <h4 className="font-bold text-[#21182F] text-base">
                      {ibccEquivalenceData.sscSection.overseasCohort.label}
                    </h4>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#996515] bg-white px-2.5 py-0.5 rounded-full border border-[#DFBE7A]/30 mb-4 inline-block">
                    {ibccEquivalenceData.sscSection.overseasCohort.count}
                  </span>
                  <ul className="space-y-2 mt-2">
                    {ibccEquivalenceData.sscSection.overseasCohort.subjects.map((sub, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#432A73] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Assessment Note */}
              <div className="p-4 rounded-xl bg-white border border-[#7952C7]/15 flex items-start gap-3 text-xs text-[#605274]">
                <AlertCircle className="w-4 h-4 text-[#7952C7] shrink-0 mt-0.5" />
                <span>{ibccEquivalenceData.sscSection.assessmentNote}</span>
              </div>
            </div>
          ) : (
            /* WACE HSSC Equivalence Panel */
            <div className="waen-glass-panel p-8 sm:p-10 rounded-3xl border-2 border-[#DFBE7A]/40 shadow-2xl bg-white/95">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#DFBE7A]/20">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DFBE7A] bg-[#FAF6EC] px-3 py-1 rounded-full border border-[#DFBE7A]/30">
                    {ibccEquivalenceData.hsscSection.stage}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#21182F] mt-2">
                    {ibccEquivalenceData.hsscSection.heading}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#FAF6EC] flex items-center justify-center text-[#996515] shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#DFBE7A]" />
                </div>
              </div>

              <div className="text-sm sm:text-base text-[#605274] leading-relaxed space-y-3 mb-8">
                {ibccEquivalenceData.hsscSection.text.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* 4 Selectable Academic Pathway Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {ibccEquivalenceData.hsscSection.pathways.map((pathway, idx) => (
                  <div
                    key={pathway.name}
                    onClick={() => setSelectedPathwayIndex(idx)}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      selectedPathwayIndex === idx
                        ? "bg-[#432A73] text-white border-[#DFBE7A] shadow-md scale-102"
                        : "bg-white text-[#21182F] border-[#7952C7]/15 hover:border-[#7952C7]/40"
                    }`}
                  >
                    <div
                      className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                        selectedPathwayIndex === idx ? "text-[#DFBE7A]" : "text-[#7952C7]"
                      }`}
                    >
                      Pathway 0{idx + 1}
                    </div>
                    <h5 className="font-extrabold text-base mb-2">
                      {pathway.name}
                    </h5>
                    <p
                      className={`text-xs leading-relaxed ${
                        selectedPathwayIndex === idx ? "text-[#EDE5FA]/90" : "text-[#605274]"
                      }`}
                    >
                      {pathway.scope}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#DFBE7A]/30 flex items-center justify-between text-xs text-[#996515]">
                <span>{ibccEquivalenceData.hsscSection.guidanceNote}</span>
                <a
                  href="#wace-pathways-table"
                  className="font-bold underline flex items-center gap-1"
                >
                  <span>View Subject Combinations</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* ATAR & IBCC Clarity Callout */}
        <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-white border border-[#7952C7]/20 shadow-sm mb-16 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#EDE5FA] flex items-center justify-center shrink-0 text-[#7952C7]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-[#21182F] mb-1">
              {ibccEquivalenceData.atarNotice.heading}
            </h4>
            <p className="text-xs sm:text-sm text-[#605274] leading-relaxed">
              "{ibccEquivalenceData.atarNotice.text}"
            </p>
          </div>
        </div>

        {/* Closing International Opportunities Banner */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-r from-[#432A73] via-[#5A2775] to-[#7952C7] p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="cinematic-glow w-[350px] h-[350px] bg-[#DFBE7A]/25 -bottom-20 -left-20" />
          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#DFBE7A] block mb-2">
              {ibccEquivalenceData.closingSection.tagline}
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-wider text-[#FAF9FD] mb-4">
              {ibccEquivalenceData.closingSection.banner}
            </h3>
            <p className="text-sm sm:text-base text-[#EDE5FA]/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              {ibccEquivalenceData.closingSection.text}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#interactive-bookshelf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#432A73] font-bold text-sm shadow-md hover:bg-[#EDE5FA] transition-all"
              >
                Explore WACE Pathways
              </a>
              <a
                href="https://ibcc.edu.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-bold text-sm border border-white/30 backdrop-blur-md hover:bg-white/20 transition-all"
              >
                Visit Official IBCC Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
