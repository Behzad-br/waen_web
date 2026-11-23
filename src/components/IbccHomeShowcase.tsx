import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Layers,
  ChevronRight,
  GraduationCap,
  Landmark,
  Scale,
  FileBadge,
} from "lucide-react";

interface IbccPillar {
  id: string;
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBg: string;
  iconBg: string;
  features: string[];
}

const ibccPillars: IbccPillar[] = [
  {
    id: "ssc",
    number: "01",
    tag: "YEAR 10 PATHWAY",
    title: "SSC Equivalence",
    subtitle: "Secondary School Certificate (Science)",
    description:
      "Successful completion of the Western Australian Year 10 programme qualifies students for formal SSC (Science Group) equivalence, fully benchmarked against Pakistan's national matriculation standard.",
    icon: FileBadge,
    accentColor: "from-[#059669] via-[#10B981] to-[#34D399]",
    badgeBg: "bg-emerald-100/90 text-[#047857] border-emerald-200",
    iconBg: "bg-emerald-50 text-[#047857]",
    features: [
      "8 subjects for Pakistan cohort (Urdu, Islamiyat, Pak Studies + STEM)",
      "5 subjects for overseas cohort (flexibility for global families)",
      "Internal school-based moderation against rigorous SCSA standards",
    ],
  },
  {
    id: "hssc",
    number: "02",
    tag: "YEAR 12 WACE",
    title: "HSSC Equivalence",
    subtitle: "Higher Secondary School Certificate (Inter)",
    description:
      "The prestigious WACE diploma awarded by SCSA provides direct equivalence to Pakistan's HSSC (Intermediate / FSc) across all primary pre-university disciplines.",
    icon: GraduationCap,
    accentColor: "from-[#6E308F] via-[#9333EA] to-[#A855F7]",
    badgeBg: "bg-purple-100/90 text-[#6E308F] border-purple-200",
    iconBg: "bg-purple-50 text-[#6E308F]",
    features: [
      "Pre-Medical stream (Biology, Chemistry, Physics)",
      "Pre-Engineering stream (Advanced Maths, Physics, Chemistry)",
      "Computer Science, Commerce, and General Science streams",
    ],
  },
  {
    id: "admissions",
    number: "03",
    tag: "CENTRAL ADMISSIONS",
    title: "National Access",
    subtitle: "PMDC, PEC & Top National Universities",
    description:
      "IBCC equivalence certificates grant complete legal eligibility for entrance tests and undergraduate admissions across all public and chartered universities in Pakistan.",
    icon: Landmark,
    accentColor: "from-[#D97706] via-[#E5A93C] to-[#F59E0B]",
    badgeBg: "bg-amber-100/90 text-[#B45309] border-amber-200",
    iconBg: "bg-amber-50 text-[#B45309]",
    features: [
      "Full eligibility for MDCAT (PMDC) and ECAT (PEC) admissions",
      "Accepted by LUMS, NUST, AKU, GIKI, FAST, and federal colleges",
      "Official conversion formula directly into Pakistan percentage metrics",
    ],
  },
  {
    id: "atar-clarity",
    number: "04",
    tag: "CRITICAL ADVANTAGE",
    title: "ATAR Independence",
    subtitle: "Equivalence Based on Academic Marks",
    description:
      "ATAR is an Australian university admission rank and is NOT required by IBCC. Equivalence is granted purely on academic subjects and SCSA school certification.",
    icon: Scale,
    accentColor: "from-[#0D9488] via-[#14B8A6] to-[#5EEAD4]",
    badgeBg: "bg-teal-100/90 text-[#0F766E] border-teal-200",
    iconBg: "bg-teal-50 text-[#0F766E]",
    features: [
      "ATAR is NOT mandatory for obtaining IBCC equivalence",
      "Evaluated purely on prescribed subject combinations & results",
      "Dual freedom: apply locally in Pakistan or globally via ATAR",
    ],
  },
];

export default function IbccHomeShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState<string>("ssc");

  return (
    <section
      id="ibcc"
      aria-labelledby="ibcc-title"
      className="relative py-20 sm:py-28 lg:py-32 scroll-mt-28 overflow-hidden bg-[#FAF9FC] selection:bg-[#E0F2FE] selection:text-[#047857]"
    >
      {/* ── Background: Bilateral Hall + Soft Frosted Glass Veil ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/assets/ibcc-hall-bg.jpg"
          alt="Bilateral Australian and Pakistani Academic Hall"
          className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-25"
        />

        {/* Soft Pearl / Light Mint & Lavender Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(253, 251, 255, 0.93) 40%, rgba(240, 253, 244, 0.90) 100%)",
          }}
        />

        {/* Dynamic Ambient Glows */}
        <div
          className="absolute -top-24 right-1/4 w-[650px] h-[650px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, rgba(209, 250, 229, 0.12) 50%, transparent 75%)",
            filter: "blur(90px)",
          }}
        />
        <div
          className="absolute bottom-10 -left-20 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(254, 240, 138, 0.22) 0%, rgba(192, 132, 252, 0.18) 50%, transparent 75%)",
            filter: "blur(100px)",
          }}
        />

        {/* Subtle Decorative Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#059669 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* ═══════════════════════════════════════════════════════════════════
            TOP TIER: EXECUTIVE DUAL HERO & OFFICIAL IBCC EMBLEM MEDALLION
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 lg:mb-20">
          {/* Left Column: Heading, Badges & Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Government Kicker Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[11px] sm:text-xs font-black tracking-wider uppercase bg-white/95 backdrop-blur-md border border-[#A7F3D0] text-[#065F46] shadow-[0_4px_16px_rgba(5,150,105,0.08)] mb-5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981] animate-pulse" />
              <span>GOVERNMENT OF PAKISTAN</span>
              <span className="text-[#DFBE7A] font-semibold text-xs">|</span>
              <span className="text-[#047857] font-bold">STATUTORY EQUIVALENCE BODY</span>
            </motion.div>

            {/* Main Section Heading */}
            <motion.h2
              id="ibcc-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#1E092B] leading-[1.14] mb-3"
            >
              Inter Boards Coordination{" "}
              <span className="bg-gradient-to-r from-[#047857] via-[#10B981] to-[#6E308F] bg-clip-text text-transparent">
                Commission (IBCC)
              </span>
            </motion.h2>

            {/* Emerald to Gold Accent Dash */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-16 h-1.5 bg-gradient-to-r from-emerald-500 to-[#DFBE7A] rounded-full my-3 origin-left shadow-sm"
            />

            {/* Lead Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-[#4F4656] leading-relaxed max-w-2xl font-medium mb-6"
            >
              The Inter Boards Coordination Commission (IBCC) is the apex federal statutory authority under the Ministry of Federal Education &amp; Professional Training, Government of Pakistan. IBCC regulates equivalence for foreign qualifications, granting full Secondary School Certificate (SSC / Matric) and Higher Secondary School Certificate (HSSC / Intermediate) equivalence to students completing Western Australian curriculum pathways.
            </motion.p>

            {/* Key Authority Credentials Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-emerald-100 shadow-xs text-xs font-bold text-[#1E092B]">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span>SSC (Matric) Science Equivalence (Year 10)</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-purple-100 shadow-xs text-xs font-bold text-[#1E092B]">
                <CheckCircle2 className="w-4 h-4 text-[#6E308F]" />
                <span>HSSC (FSc / Inter) WACE Credentials</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-amber-100 shadow-xs text-xs font-bold text-[#B45309]">
                <CheckCircle2 className="w-4 h-4 text-[#D97706]" />
                <span>Direct PMDC &amp; PEC Admissions</span>
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/curriculum#ibcc-equivalence"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm tracking-wide bg-gradient-to-r from-[#047857] via-[#059669] to-[#6E308F] shadow-[0_10px_28px_rgba(5,150,105,0.32)] hover:shadow-[0_14px_34px_rgba(5,150,105,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all group text-white"
                style={{ color: "#ffffff" }}
              >
                <span className="text-white font-bold">Explore IBCC Equivalence</span>
                <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/faqs/certification-and-recognition-in-pakistan/"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm tracking-wide bg-white text-[#065F46] border border-emerald-200 shadow-xs hover:bg-emerald-50 hover:border-emerald-300 transition-colors"
              >
                <span>Pakistan Recognition FAQs</span>
                <ExternalLink className="w-4 h-4 text-[#059669]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Prestigious Official IBCC Seal Plaque Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[440px] p-7 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(5,150,105,0.12)] flex flex-col items-center text-center group"
            >
              {/* Outer Emerald/Gold Specular Aura */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-[#DFBE7A]/30 to-[#10B981]/25 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-[#047857]/20 to-amber-300/20 rounded-full blur-2xl pointer-events-none" />

              {/* Verified Ribbon Header */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[10.5px] font-mono font-bold text-[#065F46] uppercase tracking-wider mb-5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>OFFICIAL STATUTORY EQUIVALENCE SEAL</span>
              </div>

              {/* Official 3D Medallion Emblem with Rotating Orbital Aura */}
              <div className="relative my-2 flex items-center justify-center">
                {/* Orbital Concentric Rings */}
                <div
                  className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-[#10B981]/40 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: "35s" }}
                />
                <div
                  className="absolute w-[220px] h-[220px] rounded-full border border-amber-300/35 animate-spin-reverse pointer-events-none"
                  style={{ animationDuration: "45s" }}
                />

                {/* Raised Circular Medallion */}
                <div className="relative w-[150px] h-[150px] sm:w-[165px] sm:h-[165px] rounded-full p-[3px] bg-gradient-to-tr from-[#DFBE7A] via-[#10B981] to-[#047857] shadow-[0_12px_36px_rgba(5,150,105,0.28)] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center p-3 relative overflow-hidden shadow-inner">
                    {/* Gloss sheen */}
                    <div className="absolute -top-8 left-0 right-0 h-16 bg-gradient-to-b from-white/90 to-transparent rounded-full pointer-events-none" />
                    <img
                      src="/assets/ibcc-seal-emblem.png"
                      alt="Inter Boards Coordination Commission Official Seal"
                      className="w-full h-full object-contain filter drop-shadow-sm select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Medallion Captions */}
              <h3 className="text-base sm:text-lg font-black text-[#1E092B] tracking-tight mt-5 mb-1">
                National Equivalence Commission
              </h3>
              <p className="text-xs text-[#6B7280] font-medium leading-relaxed max-w-xs mb-4">
                Statutory Federal Commission regulating foreign qualification equivalence under the Ministry of Federal Education, Islamabad.
              </p>

              {/* Official Certification Ribbon */}
              <div className="w-full pt-4 border-t border-emerald-100 flex items-center justify-between text-left">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center font-bold text-xs border border-emerald-200">
                    PK
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-[#1E092B]">Federal Equivalence Body</div>
                    <div className="text-[10px] text-[#059669] font-semibold">Recognized Nationwide</div>
                  </div>
                </div>

                <div className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                  VERIFIED
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            MIDDLE TIER: 4 EQUIVALENCE PILLARS CARDS (HIGH-END GLASS BENTO GRID)
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="mb-14">
          {/* Section Kicker and Title */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#059669] uppercase tracking-wider mb-1.5">
                <Layers className="w-4 h-4 text-[#047857]" />
                <span>FOUR CORE EQUIVALENCE PILLARS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E092B] tracking-tight">
                How IBCC Validates Western Australian Credentials
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6875] max-w-md font-medium">
              Explore the statutory equivalence framework connecting Western Australian education with Pakistan's national qualification structure.
            </p>
          </div>

          {/* Responsive 4-Column Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ibccPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activePillar === pillar.id;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`relative p-6 sm:p-7 rounded-3xl cursor-pointer transition-all duration-300 flex flex-col justify-between group ${
                    isSelected
                      ? "bg-white border-2 border-[#059669] shadow-[0_16px_36px_rgba(5,150,105,0.18)]"
                      : "bg-white/95 backdrop-blur-md border border-[rgba(167,243,208,0.4)] shadow-[0_10px_28px_rgba(5,150,105,0.06)] hover:border-[#059669]/50 hover:shadow-[0_14px_32px_rgba(5,150,105,0.12)]"
                  }`}
                >
                  {/* Top Glowing Gradient Accent Line */}
                  <div
                    className={`absolute top-0 left-8 right-8 h-[3px] rounded-full bg-gradient-to-r ${pillar.accentColor} transition-opacity duration-300 ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  <div>
                    {/* Card Header: 3D Badge + Pillar Number */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-14 h-14 rounded-2xl p-[2px] bg-gradient-to-tr ${pillar.accentColor} shadow-[0_8px_18px_rgba(5,150,105,0.22)] flex items-center justify-center group-hover:scale-105 transition-transform`}
                      >
                        <div className={`w-full h-full rounded-[14px] ${pillar.iconBg} flex items-center justify-center`}>
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>

                      <span className="text-2xl font-black text-[#DFBE7A]/90 font-mono tracking-tighter">
                        {pillar.number}
                      </span>
                    </div>

                    {/* Tag Badge */}
                    <span
                      className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border mb-2 ${pillar.badgeBg}`}
                    >
                      {pillar.tag}
                    </span>

                    {/* Pillar Title & Subtitle */}
                    <h4 className="text-lg sm:text-xl font-black text-[#1E092B] tracking-tight group-hover:text-[#047857] transition-colors mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs font-bold text-[#059669] mb-3">
                      {pillar.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#5A5162] leading-relaxed font-medium mb-5">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="pt-4 border-t border-emerald-50 space-y-2 mt-auto">
                    {pillar.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-[11px] text-[#4F4656] font-medium leading-tight">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Bottom Arrow Bar */}
                  <div className="mt-5 pt-3 flex items-center justify-between text-xs font-bold text-[#047857] group-hover:translate-x-0.5 transition-transform">
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {isSelected ? "Active Equivalence" : "Explore Detail"}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#047857] text-white"
                          : "bg-emerald-100 text-[#047857] group-hover:bg-[#047857] group-hover:text-white"
                      }`}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            BOTTOM TIER: BILATERAL CORRIDOR & ADMISSIONS ASSURANCE
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-r from-white via-[#F0FDF4] to-[#FAF5FF] border border-[rgba(167,243,208,0.45)] shadow-[0_16px_40px_rgba(5,150,105,0.08)] overflow-hidden"
        >
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* Medallion / Crest Corridor Asset */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: [-5, 5, -5],
                      }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center"
              >
                {/* Glow ring */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#047857]/20 via-[#DFBE7A]/30 to-[#6E308F]/20 rounded-full blur-lg" />
                <img
                  src="/assets/waen-crest.png"
                  alt="WAEN Pakistan Official Crest"
                  className="w-full h-full object-contain filter drop-shadow-xl select-none"
                />
              </motion.div>
            </div>

            {/* Middle Narrative: Bilateral Security */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 border border-emerald-200 text-[#065F46] text-[10.5px] font-mono font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>BILATERAL ACADEMIC RECOGNITION</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black text-[#1E092B] tracking-tight mb-2">
                Study Globally, Progress Locally
              </h4>

              <p className="text-xs sm:text-sm text-[#554D5C] leading-relaxed font-medium mb-4">
                Through formal IBCC equivalence, students enrolled in Western Australian schools in Pakistan enjoy seamless transitions into local medical, engineering, and federal institutions. Families retain the dual advantage: the prestigious WACE credential for Ivy League and Australian universities, and certified national equivalence in Pakistan.
              </p>

              {/* Metric Highlights Strip */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#047857]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Matric &amp; Inter Equivalence</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Zero ATAR Dependency</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Federal PMDC / PEC Recognition</span>
                </div>
              </div>
            </div>

            {/* Right Action Button Column */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3">
              <Link
                to="/curriculum#ibcc-equivalence"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide bg-gradient-to-r from-[#047857] to-[#10B981] shadow-[0_10px_24px_rgba(5,150,105,0.32)] hover:shadow-[0_14px_30px_rgba(5,150,105,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all group text-center text-white"
                style={{ color: "#ffffff" }}
              >
                <span className="text-white font-bold">IBCC Guidelines</span>
                <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/curriculum"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold text-xs tracking-wide bg-white/95 text-[#065F46] border border-emerald-200/90 shadow-xs hover:bg-emerald-50 transition-colors text-center"
              >
                <span>Curriculum Overview</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#059669]" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
