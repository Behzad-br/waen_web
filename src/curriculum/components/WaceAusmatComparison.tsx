import { useRef } from "react";
import { GitCompare, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { waceVsAusmatData } from "../data/curriculumData";

export default function WaceAusmatComparison() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardWaceRef = useRef<HTMLDivElement>(null);
  const cardAusmatRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(
        cardWaceRef.current,
        { opacity: 0, x: -30, rotateY: 5 },
        { opacity: 1, x: 0, rotateY: 0, duration: 0.8, ease: "power2.out" }
      ).fromTo(
        cardAusmatRef.current,
        { opacity: 0, x: 30, rotateY: -5 },
        { opacity: 1, x: 0, rotateY: 0, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="wace-vs-ausmat"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden"
    >
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#EDE5FA]/60 -top-10 right-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 border border-[#7952C7]/20">
            <GitCompare className="w-3.5 h-3.5 text-[#7952C7]" />
            Side-by-Side Pathway Analysis
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {waceVsAusmatData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#605274] leading-relaxed">
            {waceVsAusmatData.intro}
          </p>
        </div>

        {/* Desktop Side-by-Side Comparison Columns with Subtle 3D Depth */}
        <div className="hidden md:grid grid-cols-12 gap-8 max-w-5xl mx-auto" style={{ perspective: "1200px" }}>
          {/* Column A: WACE (Two-Year Route) */}
          <div
            ref={cardWaceRef}
            className="col-span-6 waen-glass-panel p-8 rounded-3xl border-2 border-[#7952C7]/30 shadow-xl bg-white/95 flex flex-col justify-between"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#7952C7]/15">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EDE5FA] flex items-center justify-center text-[#7952C7]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7]">
                      Standard Route
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#21182F]">
                      WACE
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#EDE5FA] text-xs font-bold text-[#432A73]">
                  2 Years
                </span>
              </div>

              <div className="space-y-4">
                {waceVsAusmatData.columns.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAF9FD] border border-[#7952C7]/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#605274] block mb-1">
                      {item.feature}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#21182F]">
                      {item.wace}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#7952C7]/15 flex items-center gap-2 text-xs text-[#605274]">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>Full cohort immersion across Year 11 & Year 12</span>
            </div>
          </div>

          {/* Column B: AUSMAT (Accelerated 1-Year Route) */}
          <div
            ref={cardAusmatRef}
            className="col-span-6 waen-glass-panel p-8 rounded-3xl border-2 border-[#DFBE7A]/40 shadow-xl bg-white/95 flex flex-col justify-between"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#DFBE7A]/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF6EC] flex items-center justify-center text-[#996515]">
                    <Zap className="w-6 h-6 text-[#DFBE7A]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#DFBE7A]">
                      Accelerated Route
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#21182F]">
                      AUSMAT
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF6EC] text-xs font-bold text-[#996515]">
                  1 Year
                </span>
              </div>

              <div className="space-y-4">
                {waceVsAusmatData.columns.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#FAF9FD] border border-[#DFBE7A]/15">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#605274] block mb-1">
                      {item.feature}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#21182F]">
                      {item.ausmat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DFBE7A]/20 flex items-center gap-2 text-xs text-[#605274]">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>Direct intensive Year 12 curriculum and examination</span>
            </div>
          </div>
        </div>

        {/* Mobile Paired Detail Cards */}
        <div className="md:hidden flex flex-col gap-4 mt-6">
          {waceVsAusmatData.columns.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-[#7952C7]/20 shadow-xs">
              <span className="text-xs font-bold uppercase text-[#7952C7] block mb-2">
                {item.feature}
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-[#EDE5FA]/50 border border-[#7952C7]/15">
                  <span className="font-bold text-[#432A73] block mb-0.5">WACE</span>
                  <span className="text-[#21182F] font-semibold">{item.wace}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF6EC] border border-[#DFBE7A]/30">
                  <span className="font-bold text-[#996515] block mb-0.5">AUSMAT</span>
                  <span className="text-[#21182F] font-semibold">{item.ausmat}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Clarification Callout Note */}
        <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-2xl bg-white border border-[#7952C7]/20 text-xs sm:text-sm text-[#432A73] font-semibold shadow-xs">
          * {waceVsAusmatData.clarificationNote}
        </div>
      </div>
    </section>
  );
}
