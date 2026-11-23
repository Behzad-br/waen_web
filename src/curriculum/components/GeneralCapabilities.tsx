import { useRef } from "react";
import {
  FileText,
  Calculator,
  Monitor,
  Lightbulb,
  Users,
  Scale,
  Globe,
  Sparkles,
  Compass
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { generalCapabilitiesData } from "../data/curriculumData";

export default function GeneralCapabilities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const centerHubRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const nodes = nodesRef.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(
        centerHubRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.6)" }
      ).fromTo(
        nodes,
        {
          opacity: 0,
          scale: 0.88,
          // Entering gently from slight spatial offsets
          x: (i) => (i % 2 === 0 ? -30 : 30),
          y: (i) => (i < 3 ? -25 : 25)
        },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out"
        },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  const getCapIcon = (iconName: string) => {
    switch (iconName) {
      case "FileText":
        return <FileText className="w-5 h-5 text-[#7952C7]" />;
      case "Calculator":
        return <Calculator className="w-5 h-5 text-[#6E308F]" />;
      case "Monitor":
        return <Monitor className="w-5 h-5 text-[#5A2775]" />;
      case "Lightbulb":
        return <Lightbulb className="w-5 h-5 text-[#DFBE7A]" />;
      case "Users":
        return <Users className="w-5 h-5 text-[#7B439B]" />;
      case "Scale":
        return <Scale className="w-5 h-5 text-[#8A57A6]" />;
      case "Globe":
        return <Globe className="w-5 h-5 text-[#10B981]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#7952C7]" />;
    }
  };

  return (
    <section
      ref={containerRef}
      id="general-capabilities"
      className="relative py-24 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden"
    >
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#EDE5FA]/70 top-10 right-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 border border-[#7952C7]/20">
            <Compass className="w-3.5 h-3.5 text-[#7952C7]" />
            Transdisciplinary Fluency
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            {generalCapabilitiesData.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#605274] leading-relaxed">
            "{generalCapabilitiesData.intro}"
          </p>
        </div>

        {/* Central Learning Hub Symbol */}
        <div
          ref={centerHubRef}
          className="w-20 h-20 mx-auto mb-12 rounded-3xl bg-gradient-to-tr from-[#432A73] to-[#7952C7] p-1 shadow-xl shadow-[#7952C7]/25 flex items-center justify-center text-white relative z-10"
        >
          <div className="w-full h-full rounded-[22px] bg-[#21182F] flex flex-col items-center justify-center">
            <Sparkles className="w-8 h-8 text-[#DFBE7A]" />
            <span className="text-[10px] font-black uppercase tracking-wider text-[#EDE5FA] mt-0.5">
              7 Skills
            </span>
          </div>
        </div>

        {/* Constellation Grid of 7 Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {generalCapabilitiesData.capabilities.map((cap, idx) => (
            <div
              key={cap.id}
              ref={(el) => {
                nodesRef.current[idx] = el;
              }}
              className="p-6 rounded-2xl bg-white border border-[#7952C7]/20 shadow-sm hover:shadow-lg hover:border-[#7952C7]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#EDE5FA] flex items-center justify-center shadow-2xs">
                    {getCapIcon(cap.icon)}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#7952C7]">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#21182F] mb-2 leading-snug">
                  {cap.name}
                </h4>
                <p className="text-sm text-[#605274] leading-relaxed">
                  {cap.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#7952C7]/10 flex items-center justify-between text-[11px] font-semibold text-[#7952C7]">
                <span>Essential Capability</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7952C7]" />
              </div>
            </div>
          ))}

          {/* 8th Slot: Summary Callout Card for Balanced 4-Col Grid */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#432A73] to-[#2E113C] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 text-[#DFBE7A]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">
                Lifelong Preparedness
              </h4>
              <p className="text-sm text-[#EDE5FA]/90 leading-relaxed">
                {generalCapabilitiesData.closing}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 text-xs text-[#DFBE7A] font-semibold">
              Holistic Student Growth
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
