import { useRef } from "react";
import { ArrowRight, Compass, Sparkles, BookOpen, FileBadge } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { curriculumCtaData } from "../data/curriculumData";

interface CurriculumCTAProps {
  onExplore?: (targetId?: string) => void;
}

export default function CurriculumCTA({ onExplore }: CurriculumCTAProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      gsap.fromTo(
        ".cta-box-converge",
        { opacity: 0, scale: 0.92, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 85%",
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
      id="curriculum-cta"
      className="relative py-28 px-6 sm:px-10 lg:px-16 bg-gradient-to-b from-[#FAF9FD] via-[#F4EEFB] to-[#EDE5FA] overflow-hidden"
    >
      {/* Background Lighting & Converging Pathway Rays */}
      <div className="cinematic-glow w-[700px] h-[700px] bg-[#7952C7]/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#DFBE7A]/20 -top-20 right-10" />

      <div className="relative z-10 max-w-5xl mx-auto text-center cta-box-converge">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#7952C7]/20 text-xs font-bold uppercase tracking-widest text-[#432A73] mb-6 shadow-sm">
          <Sparkles className="w-4 h-4 text-[#DFBE7A]" />
          Empowering The Next Generation
        </div>

        {/* Main Display Statement */}
        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-[#7952C7] mb-3">
          {curriculumCtaData.mainStatement}
        </h3>

        {/* Supporting Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#21182F] tracking-tight mb-6">
          {curriculumCtaData.supportingHeading}
        </h2>

        {/* Descriptive Body */}
        <p className="text-base sm:text-lg text-[#605274] leading-relaxed max-w-2xl mx-auto mb-10">
          {curriculumCtaData.text}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={curriculumCtaData.buttons[0].href}
            onClick={(e) => {
              if (onExplore) {
                e.preventDefault();
                onExplore("interactive-bookshelf");
              }
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#7952C7] to-[#432A73] text-white font-bold text-sm sm:text-base shadow-xl shadow-[#7952C7]/30 hover:shadow-2xl hover:shadow-[#7952C7]/45 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#DFBE7A]" />
            <span>{curriculumCtaData.buttons[0].label}</span>
          </a>

          <a
            href={curriculumCtaData.buttons[1].href}
            onClick={(e) => {
              if (onExplore) {
                e.preventDefault();
                onExplore("education-pathways");
              }
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#432A73] font-bold text-sm sm:text-base border border-[#7952C7]/20 shadow-md hover:bg-[#EDE5FA] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#7952C7]" />
            <span>{curriculumCtaData.buttons[1].label}</span>
          </a>

          <a
            href={curriculumCtaData.buttons[2].href}
            onClick={(e) => {
              if (onExplore) {
                e.preventDefault();
                onExplore("ibcc-equivalence");
              }
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/80 text-[#605274] font-bold text-sm sm:text-base border border-[#7952C7]/20 hover:text-[#432A73] hover:bg-white hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <FileBadge className="w-4 h-4 text-[#7952C7]" />
            <span>{curriculumCtaData.buttons[2].label}</span>
          </a>
        </div>

        {/* Official Governance Seal Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#7952C7]/20 flex flex-wrap items-center justify-center gap-6 text-xs text-[#605274]">
          <span className="flex items-center gap-1.5 font-semibold text-[#432A73]">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            School Curriculum and Standards Authority (SCSA)
          </span>
          <span className="hidden sm:inline opacity-40">·</span>
          <span>Inter Boards Coordination Commission (IBCC) Harmonised</span>
          <span className="hidden sm:inline opacity-40">·</span>
          <span>Government of Western Australia</span>
        </div>
      </div>
    </section>
  );
}
