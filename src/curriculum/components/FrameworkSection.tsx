import { useRef } from "react";
import { BookOpen, CheckCircle2, Award, GraduationCap, ShieldCheck, Landmark } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { frameworkData } from "../data/curriculumData";

export default function FrameworkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centralCardRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const panels = panelsRef.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      // Reveal Header & Central Authority
      tl.fromTo(
        ".framework-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      )
        .fromTo(
          centralCardRef.current,
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.4)" },
          "-=0.4"
        )
        // Reveal each responsibility panel sequentially
        .fromTo(
          panels,
          { opacity: 0, y: 30, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.15,
            ease: "power2.out"
          },
          "-=0.3"
        )
        // Animate connection lines
        .fromTo(
          ".connection-line",
          { strokeDashoffset: 100, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.7, duration: 0.8, stagger: 0.1, ease: "power1.inOut" },
          "-=0.5"
        );
    },
    { scope: containerRef }
  );

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="w-6 h-6 text-[#7952C7]" />;
      case "CheckCircle2":
        return <CheckCircle2 className="w-6 h-6 text-[#10B981]" />;
      case "Award":
        return <Award className="w-6 h-6 text-[#DFBE7A]" />;
      case "GraduationCap":
        return <GraduationCap className="w-6 h-6 text-[#3B82F6]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#7952C7]" />;
    }
  };

  return (
    <section
      ref={containerRef}
      id="government-framework"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden"
    >
      {/* Background radial accents */}
      <div className="cinematic-glow w-[550px] h-[550px] bg-[#EDE5FA]/60 -top-20 right-10" />
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#7952C7]/10 -bottom-32 -left-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="framework-header text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 border border-[#7952C7]/20">
            <Landmark className="w-3.5 h-3.5 text-[#7952C7]" />
            Official Governance
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {frameworkData.heading}
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-[#7952C7] mb-6">
            {frameworkData.subheading}
          </p>
          <div className="text-base sm:text-lg text-[#605274] leading-relaxed space-y-4">
            <p>
              The Western Australian Curriculum operates within the education framework of the Government of Western Australia.
            </p>
            <p>
              The School Curriculum and Standards Authority (SCSA) is an independent statutory authority responsible for curriculum, assessment, achievement standards and senior secondary certification.
            </p>
            <p className="font-medium text-[#432A73]">
              This ensures clearly defined learning expectations and consistent standards of student achievement.
            </p>
          </div>
        </div>

        {/* Central SCSA Anchor + 4 Surrounding Responsibility Panels */}
        <div className="relative">
          {/* Central SCSA Pillar Card */}
          <div
            ref={centralCardRef}
            className="waen-glass-panel max-w-xl mx-auto p-8 rounded-3xl text-center mb-12 relative z-20 border-2 border-[#7952C7]/30 shadow-xl bg-gradient-to-b from-white/95 to-[#FBF9FE]/90"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-[#432A73] to-[#7952C7] flex items-center justify-center text-white shadow-lg shadow-[#7952C7]/30">
              <ShieldCheck className="w-8 h-8 text-[#DFBE7A]" />
            </div>
            <span className="text-xs font-bold tracking-widest text-[#7952C7] uppercase bg-[#EDE5FA] px-3 py-1 rounded-full">
              {frameworkData.statutoryAuthority.badge}
            </span>
            <h3 className="text-2xl font-bold text-[#21182F] mt-3 mb-1">
              {frameworkData.statutoryAuthority.name}
            </h3>
            <p className="text-sm font-semibold text-[#605274]">
              {frameworkData.statutoryAuthority.role}
            </p>
            <div className="mt-4 pt-4 border-t border-[#7952C7]/15 flex items-center justify-center gap-2 text-xs text-[#605274]">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              State Authority Responsible for Public Learning Expectations
            </div>
          </div>

          {/* 4 Connected Responsibility Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {frameworkData.pillars.map((pillar, index) => (
              <div
                key={pillar.id}
                ref={(el) => {
                  panelsRef.current[index] = el;
                }}
                className="waen-glass-panel p-6 rounded-2xl flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:border-[#7952C7]/40 transition-all duration-300 relative group bg-white/90"
              >
                {/* Panel Top */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#EDE5FA] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      {getIcon(pillar.icon)}
                    </div>
                    <span className="text-xs font-black text-[#7952C7]/50 font-mono tracking-wider">
                      {pillar.number}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#7952C7] uppercase tracking-wider block mb-1">
                    {pillar.tag}
                  </span>
                  <h4 className="text-lg font-bold text-[#21182F] mb-2 group-hover:text-[#432A73] transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-[#605274] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Panel Bottom Accent */}
                <div className="mt-6 pt-3 border-t border-[#7952C7]/10 flex items-center justify-between text-xs text-[#7952C7] font-semibold">
                  <span>SCSA Responsibility</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7952C7]" />
                </div>
              </div>
            ))}
          </div>

          {/* Educational Governance Integrity Notice */}
          <div className="mt-12 text-center max-w-2xl mx-auto px-4 py-3 rounded-xl bg-white/70 border border-[#7952C7]/15 text-xs text-[#605274]">
            <p>
              * The Western Australian Curriculum is authored and certified by SCSA, Government of Western Australia. WAEN supports schools and educators engaging with these authorised delivery standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
