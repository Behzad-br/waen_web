import { useRef } from "react";
import { Globe, Award, Sparkles, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { globalOpportunitiesData } from "../data/curriculumData";

export default function GlobalOpportunities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);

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
        ".global-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      )
        .fromTo(
          globeRef.current,
          { opacity: 0, scale: 0.88, rotation: -10 },
          { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "back.out(1.4)" },
          "-=0.4"
        )
        .fromTo(
          ".destination-card",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          ".scholarship-card",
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
      id="global-opportunities"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden"
    >
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/60 -top-20 right-0" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#7952C7]/10 -bottom-20 -left-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="global-header text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 border border-[#7952C7]/20">
            <Globe className="w-3.5 h-3.5 text-[#7952C7]" />
            International Pathways
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {globalOpportunitiesData.heading}
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-[#7952C7] mb-6">
            {globalOpportunitiesData.tagline}
          </p>
          <div className="text-base sm:text-lg text-[#605274] leading-relaxed space-y-4">
            <p>
              Western Australian education programmes have an established international presence, connecting students across multiple countries through a common framework of curriculum and achievement standards.
            </p>
            <p>
              The Western Australian Certificate of Education (WACE) supports applications to universities in Australia and internationally, subject to admission requirements.
            </p>
          </div>
        </div>

        {/* Global Visualization & Destinations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left Column: Abstract International Visualization */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div
              ref={globeRef}
              className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full bg-gradient-to-tr from-[#361547] via-[#5A2775] to-[#7952C7] p-1 shadow-2xl flex items-center justify-center overflow-hidden"
            >
              {/* Abstract Map Grid Lines */}
              <div
                className="absolute inset-0 opacity-20 rounded-full"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 1px, transparent 1px, transparent 24px), repeating-linear-gradient(90deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 1px, transparent 1px, transparent 24px)"
                }}
              />

              <div className="relative z-10 text-center px-6">
                <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-[#DFBE7A] shadow-inner">
                  <Globe className="w-8 h-8" />
                </div>
                <h4 className="text-white font-extrabold text-xl tracking-tight">
                  Global Mobility
                </h4>
                <p className="text-xs text-[#EDE5FA]/80 mt-1 max-w-[200px] mx-auto">
                  Internationally benchmarked curriculum standards recognized across continents.
                </p>
              </div>

              {/* Orbiting Region Indicators */}
              <div className="absolute top-4 left-8 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#432A73] shadow-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Australia
              </div>
              <div className="absolute top-12 right-6 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#432A73] shadow-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                United Kingdom
              </div>
              <div className="absolute bottom-10 left-6 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#432A73] shadow-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                North America
              </div>
              <div className="absolute bottom-6 right-10 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#432A73] shadow-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                Asia-Pacific
              </div>
            </div>
          </div>

          {/* Right Column: Abstract Geographic Indicators */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {globalOpportunitiesData.destinations.map((dest, idx) => (
              <div
                key={idx}
                className="destination-card p-4 rounded-2xl bg-white border border-[#7952C7]/15 shadow-2xs hover:shadow-md hover:border-[#7952C7]/30 transition-all duration-200 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EDE5FA] flex items-center justify-center text-[#7952C7] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#21182F]">
                    {dest.country}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#605274] leading-relaxed">
                    {dest.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Scholarship Section */}
        <div className="scholarship-card max-w-4xl mx-auto rounded-3xl waen-glass-panel border-2 border-[#DFBE7A]/40 p-8 sm:p-10 shadow-xl bg-white/95 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF6EC] border border-[#DFBE7A]/40 flex items-center justify-center text-[#996515] shrink-0">
                <Award className="w-7 h-7 text-[#DFBE7A]" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#996515] bg-[#FAF6EC] px-3 py-1 rounded-full">
                  Merit Recognition
                </span>
                <h3 className="text-2xl font-extrabold text-[#21182F] mt-1">
                  {globalOpportunitiesData.scholarship.title}
                </h3>
              </div>
            </div>

            <div className="text-right sm:border-l sm:border-[#DFBE7A]/30 sm:pl-6">
              <div className="text-2xl sm:text-3xl font-black text-[#996515]">
                Up to AUD 50,000
              </div>
              <div className="text-[11px] font-semibold text-[#605274]">
                At Participating Institutions
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#605274] leading-relaxed mb-6">
            "{globalOpportunitiesData.scholarship.text}"
          </p>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC]/60 border border-[#DFBE7A]/25 text-xs text-[#605274] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#DFBE7A] shrink-0" />
            <span>
              <strong>Regulatory Integrity:</strong> {globalOpportunitiesData.scholarship.disclaimer} Awards are governed by university-specific admission requirements, quotas, and criteria.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
