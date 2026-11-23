import { useRef, useState } from "react";
import { Compass, Sparkles, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { educationPathwaysData, PathwayStage } from "../data/curriculumData";

export default function EducationPathway() {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (isMobile || isReduced) return;

      const track = horizontalTrackRef.current;
      if (!track) return;

      const stagesCount = educationPathwaysData.length;
      const totalShift = (stagesCount - 1) * 600; // Controlled horizontal distance

      // Pinned master scroll timeline
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: `+=${totalShift + 400}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const index = Math.min(
            stagesCount - 1,
            Math.floor(self.progress * stagesCount)
          );
          setActiveStageIndex(index);
        }
      });

      gsap.to(track, {
        x: -totalShift,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${totalShift + 400}`,
          scrub: 1
        }
      });

      return () => {
        st.kill();
      };
    },
    { scope: containerRef }
  );

  const getStageIcon = (iconName: string) => {
    switch (iconName) {
      case "Compass":
        return <Compass className="w-6 h-6 text-[#7952C7]" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#6E308F]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-[#DFBE7A]" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-[#3B82F6]" />;
      default:
        return <Compass className="w-6 h-6 text-[#7952C7]" />;
    }
  };

  return (
    <section
      ref={containerRef}
      id="education-pathways"
      className="relative min-h-screen py-24 px-6 sm:px-10 lg:px-16 bg-[#F8F5FC] overflow-hidden flex flex-col justify-center"
    >
      {/* Background Lighting */}
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/80 top-0 left-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#7952C7]/20 text-xs font-bold text-[#432A73] uppercase tracking-wider mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#7952C7]" />
            Sequential Learning Framework
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            One Education Framework. Multiple Pathways.
          </h2>
          <p className="text-base sm:text-lg text-[#605274] leading-relaxed">
            Western Australian education offers a structured progression from Kindergarten through senior secondary schooling, with clearly defined learning expectations at each stage.
            Students build essential knowledge and capabilities before progressing towards recognised qualifications, higher education and future career opportunities.
          </p>

          {/* Interactive Stage Selector Tabs (Keyboard Accessible) */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {educationPathwaysData.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setActiveStageIndex(idx);
                  // On mobile, smooth scroll to target stage card
                  const targetCard = document.getElementById(`pathway-mobile-${stage.id}`);
                  targetCard?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  activeStageIndex === idx
                    ? "bg-[#432A73] text-white shadow-md shadow-[#432A73]/20 scale-105"
                    : "bg-white/80 text-[#605274] hover:bg-[#EDE5FA] border border-[#7952C7]/15"
                }`}
                aria-label={`View stage ${stage.stage}`}
              >
                <span className="opacity-70">{stage.number}</span>
                <span>{stage.stage}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Desktop 3D Horizontal Sliding Track (Hidden on Mobile) */}
        <div className="hidden lg:block relative overflow-visible w-full py-6">
          {/* Track Connecting Rail */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#7952C7]/20 via-[#7952C7]/50 to-[#DFBE7A]/40 -translate-y-1/2 z-0" />

          <div
            ref={horizontalTrackRef}
            className="flex items-center gap-16 relative z-10 will-change-transform"
            style={{ width: `${educationPathwaysData.length * 640}px` }}
          >
            {educationPathwaysData.map((stage: PathwayStage, idx: number) => {
              const isActive = activeStageIndex === idx;

              return (
                <div
                  key={stage.id}
                  className={`w-[540px] shrink-0 p-8 rounded-3xl waen-glass-panel border-2 transition-all duration-500 relative ${
                    isActive
                      ? "border-[#7952C7] shadow-2xl scale-100 bg-white"
                      : "border-[#7952C7]/20 opacity-80 scale-95 bg-white/80"
                  }`}
                  style={{
                    perspective: "1000px",
                    transform: isActive ? "translateZ(30px)" : "translateZ(0px)"
                  }}
                >
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#EDE5FA] flex items-center justify-center shadow-xs">
                        {getStageIcon(stage.icon)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#7952C7] uppercase tracking-wider">
                          Stage {stage.number}
                        </span>
                        <h4 className="text-xl font-extrabold text-[#21182F]">
                          {stage.stage}
                        </h4>
                      </div>
                    </div>
                    <span className="text-2xl font-black font-mono text-[#7952C7]/40">
                      {stage.number}
                    </span>
                  </div>

                  {/* Heading */}
                  <h3 className="text-2xl font-bold text-[#432A73] mb-4">
                    {stage.heading}
                  </h3>

                  {/* Body Content */}
                  <div className="text-sm sm:text-base text-[#605274] leading-relaxed space-y-3 mb-6">
                    {stage.content.split("\n\n").map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {/* Key Focus Tags */}
                  <div className="pt-4 border-t border-[#7952C7]/15">
                    <span className="text-xs font-bold text-[#432A73] uppercase tracking-wider block mb-2">
                      Key Focus:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {stage.focusLabels.map((label, lIdx) => (
                        <span
                          key={lIdx}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EDE5FA] text-[#432A73] border border-[#7952C7]/20 flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#7952C7]" />
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Progressive Timeline Fallback */}
        <div className="lg:hidden flex flex-col gap-6 mt-6">
          {educationPathwaysData.map((stage: PathwayStage) => (
            <div
              key={stage.id}
              id={`pathway-mobile-${stage.id}`}
              className="p-6 rounded-2xl bg-white border border-[#7952C7]/20 shadow-md relative"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FA] flex items-center justify-center shrink-0">
                  {getStageIcon(stage.icon)}
                </div>
                <div>
                  <span className="text-xs font-bold text-[#7952C7] uppercase">
                    Stage {stage.number}
                  </span>
                  <h4 className="text-lg font-bold text-[#21182F]">
                    {stage.stage}
                  </h4>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#432A73] mb-3">
                {stage.heading}
              </h3>

              <div className="text-sm text-[#605274] leading-relaxed space-y-2 mb-4">
                {stage.content.split("\n\n").map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#7952C7]/10">
                {stage.focusLabels.map((label, lIdx) => (
                  <span
                    key={lIdx}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EDE5FA] text-[#432A73]"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
