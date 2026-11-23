import { useRef } from "react";
import { Leaf, BarChart3, Landmark, Layers, MessageSquare, Sparkles, Network } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { integratedLearningData } from "../data/curriculumData";

export default function IntegratedLearning() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerNodeRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const cards = cardsRef.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(
        centerNodeRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" }
      )
        .fromTo(
          ".network-svg-line",
          { strokeDashoffset: 120, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.8, duration: 0.9, stagger: 0.1, ease: "power2.inOut" },
          "-=0.4"
        )
        .fromTo(
          cards,
          { opacity: 0, y: 25, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: "power2.out" },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  const getDisciplineIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case "Leaf":
        return <Leaf className="w-6 h-6" style={{ color }} />;
      case "BarChart3":
        return <BarChart3 className="w-6 h-6" style={{ color }} />;
      case "Landmark":
        return <Landmark className="w-6 h-6" style={{ color }} />;
      case "Layers":
        return <Layers className="w-6 h-6" style={{ color }} />;
      case "MessageSquare":
        return <MessageSquare className="w-6 h-6" style={{ color }} />;
      default:
        return <Sparkles className="w-6 h-6" style={{ color }} />;
    }
  };

  return (
    <section
      ref={containerRef}
      id="integrated-learning"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#F8F5FC] overflow-hidden"
    >
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/60 -top-20 -left-20" />
      <div className="cinematic-glow w-[550px] h-[550px] bg-[#DFBE7A]/15 -bottom-20 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7952C7]/20 text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Network className="w-3.5 h-3.5 text-[#7952C7]" />
            Interdisciplinary Inquiry
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {integratedLearningData.heading}
          </h2>
          <div className="text-base sm:text-lg text-[#605274] leading-relaxed space-y-3">
            <p>
              Learning does not always happen within the boundaries of a single subject.
            </p>
            <p>
              The Western Australian Curriculum provides opportunities for teachers to connect knowledge and skills across learning areas through inquiry, projects and real-world challenges.
            </p>
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#EDE5FA] text-xs font-bold text-[#432A73] mt-2">
              Scope: {integratedLearningData.scopeNote}
            </div>
          </div>
        </div>

        {/* Central Project Visual Network */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Hub Node */}
          <div
            ref={centerNodeRef}
            className="waen-glass-panel max-w-md mx-auto p-6 rounded-3xl text-center border-2 border-[#10B981]/40 shadow-xl bg-white/95 relative z-20 mb-12"
          >
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-[#059669] to-[#10B981] flex items-center justify-center text-white shadow-lg shadow-[#10B981]/30 animate-pulse-glow">
              <Leaf className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#059669] bg-[#ECFDF5] px-3 py-1 rounded-full">
              Real-World Case Study
            </span>
            <h3 className="text-2xl font-bold text-[#21182F] mt-2 mb-1">
              {integratedLearningData.caseStudy.theme}
            </h3>
            <p className="text-xs font-semibold text-[#605274]">
              {integratedLearningData.caseStudy.tagline}
            </p>
          </div>

          {/* 5 Interconnected Disciplines */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {integratedLearningData.caseStudy.disciplines.map((item, idx) => (
              <div
                key={item.subject}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="p-5 rounded-2xl bg-white border border-[#7952C7]/15 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-2xs"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    {getDisciplineIcon(item.icon, item.color)}
                  </div>
                  <h4 className="text-lg font-bold text-[#21182F] mb-1">
                    {item.subject}
                  </h4>
                  <p className="text-xs font-semibold text-[#432A73] mb-2 leading-snug">
                    {item.role}
                  </p>
                  <p className="text-xs text-[#605274] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div
                  className="mt-4 pt-2 border-t text-[11px] font-bold flex items-center gap-1.5"
                  style={{ color: item.color, borderColor: `${item.color}25` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                  Connected Node
                </div>
              </div>
            ))}
          </div>

          {/* Closing Text */}
          <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-2xl bg-white/80 border border-[#7952C7]/20 text-sm text-[#432A73] font-medium leading-relaxed">
            "{integratedLearningData.closingText}"
          </div>
        </div>
      </div>
    </section>
  );
}
