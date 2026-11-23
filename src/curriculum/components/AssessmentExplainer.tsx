import { useRef, useState } from "react";
import { Award, Percent, BookOpen, CheckCircle2, Sparkles, Scale } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { assessmentAtarData } from "../data/curriculumData";

export default function AssessmentExplainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftArcRef = useRef<SVGCircleElement>(null);
  const rightArcRef = useRef<SVGCircleElement>(null);
  const [flippedCard, setFlippedCard] = useState<boolean>(false);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Split 50/50 Circle approach animation
      tl.fromTo(
        ".split-circle-container",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" }
      )
        .fromTo(
          leftArcRef.current,
          { strokeDashoffset: 157, opacity: 0 },
          { strokeDashoffset: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          rightArcRef.current,
          { strokeDashoffset: 157, opacity: 0 },
          { strokeDashoffset: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
          "-=0.7"
        )
        .fromTo(
          ".assessment-panel-box",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          ".distinction-banner",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="assessment-section"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#F8F5FC] overflow-hidden"
    >
      <div className="cinematic-glow w-[550px] h-[550px] bg-[#EDE5FA]/70 top-10 left-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7952C7]/20 text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Scale className="w-3.5 h-3.5 text-[#7952C7]" />
            Rigorous Academic Evaluation
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {assessmentAtarData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#605274] leading-relaxed">
            {assessmentAtarData.splitSection.intro}
          </p>
        </div>

        {/* 50% / 50% Split Graphic Scene */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left 50%: School-Based Assessment Panel */}
            <div className="md:col-span-4 assessment-panel-box waen-glass-panel p-6 rounded-3xl border-2 border-[#7952C7]/25 shadow-lg bg-white/95 text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#EDE5FA] flex items-center justify-center text-[#7952C7] font-black text-xl">
                {assessmentAtarData.splitSection.internal.percentage}
              </div>
              <h4 className="text-lg font-bold text-[#21182F] mb-2">
                {assessmentAtarData.splitSection.internal.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#605274] leading-relaxed">
                {assessmentAtarData.splitSection.internal.description}
              </p>
              <div className="mt-4 pt-3 border-t border-[#7952C7]/10 text-xs font-semibold text-[#7952C7]">
                Continuous In-School Evidence
              </div>
            </div>

            {/* Center: Split Circle 50/50 SVG Visualisation */}
            <div className="md:col-span-4 flex flex-col items-center justify-center split-circle-container">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-48 h-48 -rotate-90" viewBox="0 0 100 100">
                  {/* Left 50% Arc (Circumference = ~314, half = 157) */}
                  <circle
                    ref={leftArcRef}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#7952C7"
                    strokeWidth="10"
                    strokeDasharray="157 314"
                    strokeLinecap="round"
                  />
                  {/* Right 50% Arc */}
                  <circle
                    ref={rightArcRef}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#DFBE7A"
                    strokeWidth="10"
                    strokeDasharray="157 314"
                    strokeDashoffset="-157"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Central Balance Symbol */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-[#21182F]">
                    50 / 50
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7952C7]">
                    ATAR Balance
                  </span>
                </div>
              </div>

              <span className="text-xs text-[#605274] mt-3 font-medium text-center">
                Year 12 ATAR Courses
              </span>
            </div>

            {/* Right 50%: External Examination Panel */}
            <div className="md:col-span-4 assessment-panel-box waen-glass-panel p-6 rounded-3xl border-2 border-[#DFBE7A]/40 shadow-lg bg-white/95 text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#FAF6EC] flex items-center justify-center text-[#996515] font-black text-xl">
                {assessmentAtarData.splitSection.external.percentage}
              </div>
              <h4 className="text-lg font-bold text-[#21182F] mb-2">
                {assessmentAtarData.splitSection.external.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#605274] leading-relaxed">
                {assessmentAtarData.splitSection.external.description}
              </p>
              <div className="mt-4 pt-3 border-t border-[#DFBE7A]/20 text-xs font-semibold text-[#996515]">
                Independent SCSA Examination
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-[#605274] max-w-xl mx-auto italic">
            "{assessmentAtarData.splitSection.supportNote}"
          </div>
        </div>

        {/* What is ATAR vs WACE Certification Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Card A: WACE Certification */}
          <div className="waen-glass-panel p-8 rounded-3xl border-2 border-[#7952C7]/30 shadow-xl bg-white/95 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDE5FA] flex items-center justify-center text-[#7952C7]">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7]">
                    The Formal Award
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#21182F]">
                    {assessmentAtarData.certificationSection.heading}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#605274] leading-relaxed">
                {assessmentAtarData.certificationSection.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#7952C7]/15 flex items-center justify-between text-xs font-bold text-[#432A73]">
              <span>Issued by SCSA, Western Australia</span>
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            </div>
          </div>

          {/* Card B: What is ATAR? */}
          <div className="waen-glass-panel p-8 rounded-3xl border-2 border-[#DFBE7A]/40 shadow-xl bg-white/95 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF6EC] flex items-center justify-center text-[#996515]">
                  <Percent className="w-6 h-6 text-[#DFBE7A]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DFBE7A]">
                    Admission Percentile Rank
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#21182F]">
                    {assessmentAtarData.atarSection.heading}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#605274] leading-relaxed">
                {assessmentAtarData.atarSection.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DFBE7A]/20 flex items-center justify-between text-xs font-bold text-[#996515]">
              <span>University Selection Instrument</span>
              <span className="w-2 h-2 rounded-full bg-[#DFBE7A]" />
            </div>
          </div>
        </div>

        {/* Large Distinction Statement Banner */}
        <div className="distinction-banner max-w-4xl mx-auto rounded-3xl bg-gradient-to-r from-[#432A73] via-[#361547] to-[#21182F] p-8 sm:p-10 text-center text-white shadow-2xl border border-[#DFBE7A]/30">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#DFBE7A] block mb-2">
            Crucial Conceptual Distinction
          </span>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-wide text-[#FAF9FD]">
            {assessmentAtarData.certificationSection.distinctionStatement}
          </h3>
        </div>
      </div>
    </section>
  );
}
