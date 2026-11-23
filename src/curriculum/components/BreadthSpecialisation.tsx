import { useRef } from "react";
import { GitBranch, Compass, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { breadthSpecialisationData } from "../data/curriculumData";

export default function BreadthSpecialisation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trunkRef = useRef<SVGPathElement>(null);
  const branchesRef = useRef<HTMLDivElement>(null);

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

      tl.fromTo(
        ".breadth-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      )
        .fromTo(
          trunkRef.current,
          { strokeDashoffset: 300, opacity: 0 },
          { strokeDashoffset: 0, opacity: 1, duration: 1, ease: "power1.inOut" },
          "-=0.4"
        )
        .fromTo(
          branchesRef.current,
          { opacity: 0, scaleY: 0.8 },
          { opacity: 1, scaleY: 1, duration: 0.9, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          ".specialisation-pill",
          { opacity: 0, y: 20, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.4)" },
          "-=0.6"
        )
        .fromTo(
          ".banner-statement",
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.4"
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="breadth-specialisation"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#F8F5FC] overflow-hidden"
    >
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/60 top-0 left-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="breadth-header text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7952C7]/20 text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <GitBranch className="w-3.5 h-3.5 text-[#7952C7]" />
            Academic Progression
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {breadthSpecialisationData.heading}
          </h2>
          <div className="text-base sm:text-lg text-[#605274] leading-relaxed space-y-3">
            {breadthSpecialisationData.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* Branching Pathway Visual: Single Trunk into Specialised Branches */}
        <div className="max-w-4xl mx-auto mb-16 relative">
          <div className="flex flex-col items-center">
            {/* Branches: Senior Specialisation Options */}
            <div ref={branchesRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-8">
              {[
                { title: "Pre-Medical", scope: "Health & Bio Sciences", color: "#10B981" },
                { title: "Pre-Engineering", scope: "Math & Applied Sciences", color: "#3B82F6" },
                { title: "Computer Science", scope: "Software & Digital Systems", color: "#8B5CF6" },
                { title: "Business Group", scope: "Finance & Enterprise", color: "#EC4899" }
              ].map((branch) => (
                <div
                  key={branch.title}
                  className="specialisation-pill p-5 rounded-2xl bg-white border-2 shadow-sm text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  style={{ borderColor: `${branch.color}50` }}
                >
                  <div
                    className="w-3 h-3 rounded-full mx-auto mb-2"
                    style={{ backgroundColor: branch.color }}
                  />
                  <div className="font-bold text-[#21182F] text-sm sm:text-base mb-1">
                    {branch.title}
                  </div>
                  <div className="text-xs text-[#605274]">
                    {branch.scope}
                  </div>
                </div>
              ))}
            </div>

            {/* SVG Divergence Curves */}
            <svg
              className="w-full h-24 max-w-lg mb-2 overflow-visible branching-pathway-svg"
              viewBox="0 0 400 80"
              fill="none"
            >
              {/* Branch 1 */}
              <path
                d="M200 80 C 200 40, 50 50, 50 0"
                stroke="#10B981"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              {/* Branch 2 */}
              <path
                d="M200 80 C 200 40, 150 40, 150 0"
                stroke="#3B82F6"
                strokeWidth="3"
              />
              {/* Branch 3 */}
              <path
                d="M200 80 C 200 40, 250 40, 250 0"
                stroke="#8B5CF6"
                strokeWidth="3"
              />
              {/* Branch 4 */}
              <path
                d="M200 80 C 200 40, 350 50, 350 0"
                stroke="#EC4899"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
            </svg>

            {/* Foundational Trunk: Kindergarten to Year 10 */}
            <div className="waen-glass-panel px-8 py-5 rounded-2xl border-2 border-[#7952C7]/30 shadow-lg text-center bg-white/95 max-w-md w-full">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7952C7] bg-[#EDE5FA] px-3 py-1 rounded-full">
                Compulsory Foundation Trunk
              </span>
              <h4 className="text-xl font-bold text-[#21182F] mt-2 mb-1">
                Kindergarten to Year 10
              </h4>
              <p className="text-xs text-[#605274]">
                Broad learning across 8 learning areas discovers individual academic potential before course selection.
              </p>
            </div>
          </div>
        </div>

        {/* Display Banner Statement */}
        <div className="banner-statement max-w-4xl mx-auto rounded-3xl bg-gradient-to-r from-[#432A73] via-[#5A2775] to-[#7952C7] p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="cinematic-glow w-[350px] h-[350px] bg-[#DFBE7A]/30 -top-20 -right-20" />
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider text-[#FAF9FD] mb-3">
              {breadthSpecialisationData.bannerStatement}
            </h3>
            <p className="text-sm sm:text-base text-[#EDE5FA]/90 max-w-2xl mx-auto mb-8">
              {breadthSpecialisationData.subtext}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#education-pathways"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#432A73] font-bold text-sm shadow-md hover:bg-[#EDE5FA] hover:shadow-lg transition-all duration-300"
              >
                <Compass className="w-4 h-4 text-[#7952C7]" />
                Explore Education Pathways
              </a>
              <a
                href="#assessment-section"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-bold text-sm border border-white/30 backdrop-blur-md hover:bg-white/20 transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 text-[#DFBE7A]" />
                Discover Teaching & Assessment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
