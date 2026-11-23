import React from "react";
import { CheckCircle2, Award } from "lucide-react";

export interface EquivalenceCardProps {
  id: string;
  tag: string;
  level: string;
  group: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  badgeTextColor: string;
  refCard?: React.RefObject<HTMLDivElement | null>;
  className?: string;
}

export default function EquivalenceCard({
  tag,
  level,
  group,
  description,
  accentColor,
  badgeBg,
  badgeTextColor,
  refCard,
  className = "",
}: EquivalenceCardProps) {
  return (
    <div
      ref={refCard}
      className={`relative w-full max-w-[310px] sm:max-w-[350px] p-4 sm:p-5 lg:p-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-white/80 shadow-[0_14px_34px_rgba(8,29,58,0.08)] transition-all duration-300 group flex flex-col justify-between ${className}`}
      style={{
        boxShadow: "0 14px 34px rgba(8, 29, 58, 0.08), 0 1px 2px rgba(187, 147, 85, 0.18)",
      }}
    >
      {/* Top Gold Accent Ambient Glow Line */}
      <div
        className="absolute top-0 left-6 right-6 h-[2.5px] rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />

      <div>
        {/* Card Header: Level Tag Pill & Status Icon */}
        <div className="flex items-center justify-between mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase border"
            style={{
              backgroundColor: badgeBg,
              color: badgeTextColor,
              borderColor: `${accentColor}33`,
            }}
          >
            <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" style={{ color: accentColor }} />
            <span>{tag}</span>
          </span>

          <div
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: accentColor }} />
          </div>
        </div>

        {/* Large Qualification Heading (SSC or HSSC) */}
        <div className="mb-1.5">
          <h3 className="text-2xl sm:text-3xl font-black text-[#081D3A] tracking-tight leading-none">
            {level}
          </h3>
          <p
            className="text-xs sm:text-[13px] font-bold tracking-wide mt-1"
            style={{ color: accentColor }}
          >
            {group}
          </p>
        </div>

        {/* Descriptive Body */}
        <p className="text-[11px] sm:text-xs text-[#475569] leading-relaxed font-medium mt-2">
          {description}
        </p>
      </div>

      {/* Verified Equivalence Verification Strip */}
      <div className="mt-4 pt-2.5 border-t border-[#F1F5F9] flex items-center justify-between text-[10px] sm:text-[11px] font-semibold text-[#64748B]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
          <span>IBCC Recognized</span>
        </span>
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[#BB9355] font-bold">
          Statutory Framework
        </span>
      </div>
    </div>
  );
}
