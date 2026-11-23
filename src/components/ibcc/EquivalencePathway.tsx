import React from "react";
import { Sparkles } from "lucide-react";

interface EquivalencePathwayProps {
  pathwayRef?: React.RefObject<HTMLDivElement | null>;
  pathSvgRef?: React.RefObject<SVGPathElement | null>;
  labelsRef?: React.RefObject<HTMLDivElement | null>;
}

export default function EquivalencePathway({
  pathwayRef,
  pathSvgRef,
  labelsRef,
}: EquivalencePathwayProps) {
  return (
    <div
      ref={pathwayRef}
      className="relative w-full max-w-4xl mx-auto my-4 pointer-events-none select-none z-10"
    >
      {/* ── Glowing Golden Visual Line Connector ── */}
      <div className="relative w-full h-8 flex items-center justify-center">
        <svg
          viewBox="0 0 800 40"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Ambient Blur Background Glow */}
          <path
            d="M 50 20 C 250 20, 320 20, 400 20 C 480 20, 550 20, 750 20"
            stroke="#BB9355"
            strokeWidth="6"
            strokeOpacity="0.25"
            filter="blur(4px)"
          />

          {/* Primary Crisp Animated Gold Line */}
          <path
            ref={pathSvgRef}
            d="M 50 20 C 250 20, 320 20, 400 20 C 480 20, 550 20, 750 20"
            stroke="url(#pathway-gold-gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="pathway-line-anim"
          />

          {/* Left & Right Node Rings */}
          <circle cx="50" cy="20" r="5" fill="#214B82" stroke="#BB9355" strokeWidth="2" />
          <circle cx="750" cy="20" r="5" fill="#065F46" stroke="#BB9355" strokeWidth="2" />

          {/* Gradient Definition */}
          <defs>
            <linearGradient id="pathway-gold-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#214B82" />
              <stop offset="25%" stopColor="#BB9355" />
              <stop offset="50%" stopColor="#FFF1B8" />
              <stop offset="75%" stopColor="#BB9355" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Illuminated Coronal Seal Node */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="px-3.5 py-1 rounded-full bg-white/95 border border-[#BB9355]/40 shadow-[0_4px_16px_rgba(187,147,85,0.25)] flex items-center gap-1.5 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#BB9355] animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#081D3A]">
              TWO NATIONS · ONE EDUCATIONAL PATHWAY
            </span>
          </div>
        </div>
      </div>

      {/* ── Country Labels Beneath Flags ── */}
      <div
        ref={labelsRef}
        className="w-full flex items-center justify-between px-4 sm:px-12 mt-1 text-xs font-semibold"
      >
        {/* Left: Australia */}
        <div className="flex flex-col items-start text-left">
          <span className="text-xs sm:text-sm font-black tracking-wider text-[#081D3A] uppercase">
            AUSTRALIA
          </span>
          <span className="text-[10.5px] sm:text-xs text-[#214B82] font-bold">
            Western Australian Curriculum
          </span>
        </div>

        {/* Right: Pakistan */}
        <div className="flex flex-col items-end text-right">
          <span className="text-xs sm:text-sm font-black tracking-wider text-[#081D3A] uppercase">
            PAKISTAN
          </span>
          <span className="text-[10.5px] sm:text-xs text-[#065F46] font-bold">
            IBCC Equivalence Pathways
          </span>
        </div>
      </div>
    </div>
  );
}
