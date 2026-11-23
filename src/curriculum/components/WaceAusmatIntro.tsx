import { useRef } from "react";
import { GraduationCap, Sparkles, BookMarked, Landmark } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { waceAusmatIntroData } from "../data/curriculumData";

export default function WaceAusmatIntro() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      gsap.fromTo(
        ".wace-intro-content",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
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
      id="wace-ausmat-intro"
      className="relative pt-24 pb-12 px-6 sm:px-10 lg:px-16 bg-gradient-to-b from-[#F8F5FC] via-[#1E162F] to-[#151022] text-white overflow-hidden transition-colors duration-700"
    >
      {/* Cinematic Deep Atmosphere */}
      <div className="cinematic-glow w-[700px] h-[700px] bg-[#7952C7]/20 -top-40 right-10" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#DFBE7A]/15 bottom-0 left-10" />

      <div className="relative z-10 max-w-5xl mx-auto text-center wace-intro-content">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#DFBE7A]/30 text-xs font-bold uppercase tracking-widest text-[#DFBE7A] mb-6 shadow-sm">
          <GraduationCap className="w-4 h-4 text-[#DFBE7A]" />
          Senior Secondary Excellence
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-[#FAF9FD]">
          {waceAusmatIntroData.mainHeading}
        </h2>

        <p className="text-xl sm:text-2xl font-semibold text-[#DFBE7A] mb-6 flex items-center justify-center gap-3">
          <Sparkles className="w-5 h-5 shrink-0" />
          <span>{waceAusmatIntroData.tagline}</span>
        </p>

        <div className="text-base sm:text-lg text-[#EDE5FA]/90 leading-relaxed max-w-3xl mx-auto space-y-4">
          <p>
            Western Australian senior secondary education offers students structured pathways towards university, vocational education and future careers.
          </p>
          <p className="text-sm sm:text-base text-[#EDE5FA]/80">
            Through the Western Australian Certificate of Education (WACE) and the Australian Matriculation (AUSMAT) programme, eligible students can pursue senior secondary qualifications aligned with their academic interests and future ambitions.
          </p>
        </div>

        {/* Transition cue into the academic library bookshelf */}
        <div className="mt-12 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#151022]/90 border border-white/15 text-xs text-[#EDE5FA] font-medium shadow-md">
          <BookMarked className="w-4 h-4 text-[#DFBE7A]" />
          <span>Interactive Academic Bookshelf Below · Scroll or Select a Volume</span>
        </div>
      </div>
    </section>
  );
}
