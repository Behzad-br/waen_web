import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  ClipboardCheck,
  Award,
  Globe2,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Layers,
  ChevronRight,
} from "lucide-react";

interface Pillar {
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

const pillars: Pillar[] = [
  {
    id: "curriculum",
    number: "01",
    tag: "CURRICULUM SYLLABUS",
    title: "Curriculum Excellence",
    subtitle: "Kindergarten to Year 12 Framework",
    description:
      "Develops, monitors, and continually refines world-standard syllabi designed to cultivate critical inquiry, innovation, and holistic cognitive growth.",
    icon: BookOpen,
    accentColor: "from-[#6E308F] via-[#8A3DAF] to-[#9333EA]",
    badgeBg: "bg-purple-100/90 text-[#6E308F] border-purple-200",
    iconBg: "bg-purple-50 text-[#6E308F]",
    features: [
      "State-accredited K-12 learning areas",
      "Inquiry-led modern pedagogical framework",
      "Seamless progression from early years to Year 12",
    ],
  },
  {
    id: "assessment",
    number: "02",
    tag: "EXAMINATIONS & MODERATION",
    title: "Assessment & Exams",
    subtitle: "Equitable Statewide Systems",
    description:
      "Oversees statewide examinations, moderation systems, and standardized assessment procedures to ensure uncompromising grading validity and fairness.",
    icon: ClipboardCheck,
    accentColor: "from-[#7E22CE] via-[#9333EA] to-[#C084FC]",
    badgeBg: "bg-violet-100/90 text-[#7E22CE] border-violet-200",
    iconBg: "bg-violet-50 text-[#7E22CE]",
    features: [
      "Statewide ATAR examinations & moderation",
      "Standardized school-based assessment protocols",
      "Internationally recognized, transparent metrics",
    ],
  },
  {
    id: "standards",
    number: "03",
    tag: "QUALITY ASSURANCE",
    title: "Academic Standards",
    subtitle: "Student Achievement Benchmarks",
    description:
      "Establishes explicit benchmarks for student learning, upholding educational integrity and global equivalence across all licensed partner institutions.",
    icon: ShieldCheck,
    accentColor: "from-[#D97706] via-[#E5A93C] to-[#F59E0B]",
    badgeBg: "bg-amber-100/90 text-[#B45309] border-amber-200",
    iconBg: "bg-amber-50 text-[#B45309]",
    features: [
      "Defined learning achievement standards",
      "Institutional audits & ongoing quality moderation",
      "Direct alignment with Australian National Standards",
    ],
  },
  {
    id: "certification",
    number: "04",
    tag: "GLOBAL ACCREDITATION",
    title: "WACE Certification",
    subtitle: "Western Australian Certificate of Education",
    description:
      "Awards the internationally acclaimed WACE credential, empowering graduates with direct access to top universities in Australia and across the globe.",
    icon: Award,
    accentColor: "from-[#6E308F] via-[#A855F7] to-[#DFBE7A]",
    badgeBg: "bg-purple-100/90 text-[#6E308F] border-purple-200",
    iconBg: "bg-purple-50 text-[#6E308F]",
    features: [
      "Prestigious WACE secondary school diploma",
      "Direct entry pathway to Group of Eight & global unis",
      "Officially verified digital transcripts & credentials",
    ],
  },
];

export default function ScsaHeroShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState<string>("curriculum");

  return (
    <section
      id="scsa"
      aria-labelledby="scsa-title"
      className="relative py-20 sm:py-28 lg:py-32 scroll-mt-28 overflow-hidden bg-[#FAF8FC] selection:bg-[#EEE5F6] selection:text-[#6E308F]"
    >
      {/* ── Background: Blurred Modern Campus + Frosted Glass Veil ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/assets/scsa-modern-campus-bg.jpg"
          alt="Western Australia Campus Background"
          className="w-full h-full object-cover filter blur-[3px] scale-105 opacity-35"
        />

        {/* Soft Lavender / Pure Pearl Frost Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(253, 250, 255, 0.93) 40%, rgba(246, 238, 252, 0.90) 100%)",
          }}
        />

        {/* Dynamic Ambient Aurora Glows */}
        <div
          className="absolute -top-24 left-1/4 w-[650px] h-[650px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(192, 132, 252, 0.28) 0%, rgba(243, 232, 255, 0.12) 50%, transparent 75%)",
            filter: "blur(90px)",
          }}
        />
        <div
          className="absolute bottom-10 -right-20 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(254, 240, 138, 0.25) 0%, rgba(220, 195, 240, 0.22) 50%, transparent 75%)",
            filter: "blur(100px)",
          }}
        />

        {/* Subtle Decorative Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#6E308F 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* ═══════════════════════════════════════════════════════════════════
            TOP TIER: EXECUTIVE DUAL HERO & OFFICIAL EMBLEM MEDALLION
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 lg:mb-20">
          {/* Left Column: Heading, Badges & Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Government Kicker Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[11px] sm:text-xs font-black tracking-wider uppercase bg-white/95 backdrop-blur-md border border-[#D8BCE8] text-[#6E308F] shadow-[0_4px_16px_rgba(110,48,143,0.08)] mb-5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B] animate-pulse" />
              <span>GOVERNMENT OF WESTERN AUSTRALIA</span>
              <span className="text-[#DFBE7A] font-semibold text-xs">|</span>
              <span className="text-[#8A57A6] font-bold">STATUTORY AUTHORITY</span>
            </motion.div>

            {/* Main Section Heading */}
            <motion.h2
              id="scsa-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-[#1E092B] leading-[1.14] mb-3"
            >
              School Curriculum &amp;{" "}
              <span className="bg-gradient-to-r from-[#6E308F] via-[#9333EA] to-[#D97706] bg-clip-text text-transparent">
                Standards Authority
              </span>
            </motion.h2>

            {/* Golden Amber Accent Dash */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-16 h-1.5 bg-gradient-to-r from-amber-400 to-[#DFBE7A] rounded-full my-3 origin-left shadow-sm"
            />

            {/* Lead Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-[#4F4656] leading-relaxed max-w-2xl font-medium mb-6"
            >
              The School Curriculum and Standards Authority (SCSA) is an independent statutory authority of the Government of Western Australia. SCSA is responsible for setting and accrediting curriculum, supervising state examinations, setting student achievement benchmarks, and awarding certifications across Kindergarten to Year 12.
            </motion.p>

            {/* Key Authority Credentials Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8"
            >
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-purple-100 shadow-xs text-xs font-bold text-[#2E113C]">
                <CheckCircle2 className="w-4 h-4 text-[#6E308F]" />
                <span>Kindergarten to Year 12 Spectrum</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-purple-100 shadow-xs text-xs font-bold text-[#2E113C]">
                <CheckCircle2 className="w-4 h-4 text-[#DFBE7A]" />
                <span>WACE Official Secondary Credential</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-purple-100 shadow-xs text-xs font-bold text-emerald-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Statutory Government Assurance</span>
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
                to="/what-is-scsa/"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm tracking-wide bg-gradient-to-r from-[#6E308F] via-[#7F38A3] to-[#9333EA] shadow-[0_10px_28px_rgba(110,48,143,0.35)] hover:shadow-[0_14px_34px_rgba(110,48,143,0.48)] hover:scale-[1.02] active:scale-[0.98] transition-all group"
                style={{ color: "#ffffff" }}
              >
                <span className="text-white font-bold">Discover SCSA Framework</span>
                <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/pathways"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm tracking-wide bg-white text-[#6E308F] border border-purple-200 shadow-xs hover:bg-purple-50 hover:border-purple-300 transition-colors"
              >
                <span>Explore WACE Pathways</span>
                <ExternalLink className="w-4 h-4 text-[#8A57A6]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Prestigious Official Seal Plaque Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-[440px] p-7 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(110,48,143,0.12)] flex flex-col items-center text-center group"
            >
              {/* Outer Golden/Violet Specular Aura */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-[#DFBE7A]/30 to-[#9333EA]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-[#6E308F]/20 to-amber-300/20 rounded-full blur-2xl pointer-events-none" />

              {/* Verified Ribbon Header */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF5FF] border border-[#E9D5FF] text-[10.5px] font-mono font-bold text-[#6E308F] uppercase tracking-wider mb-5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>OFFICIAL STATUTORY SEAL</span>
              </div>

              {/* Official 3D Medallion Emblem with Rotating Orbital Aura */}
              <div className="relative my-2 flex items-center justify-center">
                {/* Orbital Concentric Ring */}
                <div
                  className="absolute w-[200px] h-[200px] rounded-full border border-dashed border-[#C084FC]/40 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: "35s" }}
                />
                <div
                  className="absolute w-[220px] h-[220px] rounded-full border border-amber-300/30 animate-spin-reverse pointer-events-none"
                  style={{ animationDuration: "45s" }}
                />

                {/* Raised Circular Medallion */}
                <div className="relative w-[150px] h-[150px] sm:w-[165px] sm:h-[165px] rounded-full p-[3px] bg-gradient-to-tr from-[#DFBE7A] via-[#C084FC] to-[#6E308F] shadow-[0_12px_36px_rgba(110,48,143,0.28)] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center p-3 relative overflow-hidden shadow-inner">
                    {/* Gloss sheen */}
                    <div className="absolute -top-8 left-0 right-0 h-16 bg-gradient-to-b from-white/90 to-transparent rounded-full pointer-events-none" />
                    <img
                      src="/assets/scsa-tree-emblem.png"
                      alt="Western Australia SCSA Tree Emblem"
                      className="w-full h-full object-contain filter drop-shadow-sm select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Medallion Captions */}
              <h3 className="text-base sm:text-lg font-black text-[#2E113C] tracking-tight mt-5 mb-1">
                State Statutory Education Authority
              </h3>
              <p className="text-xs text-[#71687A] font-medium leading-relaxed max-w-xs mb-4">
                Regulating academic rigor, examinations, and standardizing certification across Western Australia and worldwide.
              </p>

              {/* Official Certification Ribbon */}
              <div className="w-full pt-4 border-t border-purple-100 flex items-center justify-between text-left">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#F3E8FF] text-[#6E308F] flex items-center justify-center font-bold text-xs">
                    WA
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-[#2E113C]">WACE Awarding Body</div>
                    <div className="text-[10px] text-[#7E22CE] font-semibold">Recognized Worldwide</div>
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
            MIDDLE TIER: 4 STATUTORY PILLARS CARDS (HIGH-END GLASS BENTO GRID)
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="mb-14">
          {/* Section Kicker and Title for the Cards */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#8A57A6] uppercase tracking-wider mb-1.5">
                <Layers className="w-4 h-4 text-[#6E308F]" />
                <span>FOUR CORE STATUTORY PILLARS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E092B] tracking-tight">
                How SCSA Governs Educational Excellence
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6875] max-w-md font-medium">
              Click or hover over any pillar card to explore the statutory framework that underpins student success.
            </p>
          </div>

          {/* Responsive 4-Column Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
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
                      ? "bg-white border-2 border-[#6E308F] shadow-[0_16px_36px_rgba(110,48,143,0.18)]"
                      : "bg-white/95 backdrop-blur-md border border-[rgba(181,151,197,0.3)] shadow-[0_10px_28px_rgba(110,48,143,0.06)] hover:border-[#6E308F]/50 hover:shadow-[0_14px_32px_rgba(110,48,143,0.12)]"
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
                        className={`w-14 h-14 rounded-2xl p-[2px] bg-gradient-to-tr ${pillar.accentColor} shadow-[0_8px_18px_rgba(110,48,143,0.22)] flex items-center justify-center group-hover:scale-105 transition-transform`}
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
                    <h4 className="text-lg sm:text-xl font-black text-[#1E092B] tracking-tight group-hover:text-[#6E308F] transition-colors mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs font-bold text-[#8A57A6] mb-3">
                      {pillar.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#5A5162] leading-relaxed font-medium mb-5">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="pt-4 border-t border-purple-50 space-y-2 mt-auto">
                    {pillar.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-[11px] text-[#4F4656] font-medium leading-tight">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6E308F] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Bottom Arrow Bar */}
                  <div className="mt-5 pt-3 flex items-center justify-between text-xs font-bold text-[#6E308F] group-hover:translate-x-0.5 transition-transform">
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {isSelected ? "Active Framework" : "Explore Pillar"}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#6E308F] text-white"
                          : "bg-purple-100 text-[#6E308F] group-hover:bg-[#6E308F] group-hover:text-white"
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
            BOTTOM TIER: PANORAMIC INTERNATIONAL REACH & GLOBAL LICENSING
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-r from-white via-[#FCF9FF] to-[#F5EBFC] border border-[rgba(181,151,197,0.35)] shadow-[0_16px_40px_rgba(110,48,143,0.1)] overflow-hidden"
        >
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* 3D World Globe Asset Display */}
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
                <div className="absolute inset-0 bg-gradient-to-tr from-[#6E308F]/20 via-[#DFBE7A]/30 to-[#9333EA]/20 rounded-full blur-lg" />
                <img
                  src="/assets/scsa-globe-stand.png"
                  alt="3D World Globe on Stand"
                  className="w-full h-full object-contain filter drop-shadow-xl select-none"
                />
              </motion.div>
            </div>

            {/* Middle Narrative: International Reach */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/90 border border-purple-200 text-[#6E308F] text-[10.5px] font-mono font-bold uppercase tracking-wider mb-3">
                <Globe2 className="w-3.5 h-3.5" />
                <span>GLOBAL SCHOOL DELIVERY &amp; LICENSING</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black text-[#1E092B] tracking-tight mb-2">
                International Reach &amp; Off-Shore Delivery
              </h4>

              <p className="text-xs sm:text-sm text-[#554D5C] leading-relaxed font-medium mb-4">
                SCSA licenses eligible international partner schools worldwide to deliver official Western Australian curriculum programs. Students complete their studies in their home countries while graduating with the identical, world-renowned WACE diploma accepted by Ivy League, Russell Group, and Australian Group of Eight universities.
              </p>

              {/* Metric Highlights Strip */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#6E308F]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Direct University Admission</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Equivalent Australian ATAR</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
                  <span>Licensed Worldwide Programs</span>
                </div>
              </div>
            </div>

            {/* Right Action Button Column */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3">
              <Link
                to="/what-is-scsa/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide bg-gradient-to-r from-[#6E308F] to-[#9333EA] shadow-[0_10px_24px_rgba(110,48,143,0.32)] hover:shadow-[0_14px_30px_rgba(110,48,143,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all group text-center"
                style={{ color: "#ffffff" }}
              >
                <span className="text-white font-bold">Discover SCSA</span>
                <ArrowRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/pathways"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold text-xs tracking-wide bg-white/95 text-[#6E308F] border border-purple-200/90 shadow-xs hover:bg-purple-50 transition-colors text-center"
              >
                <span>Explore WACE Pathways</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A57A6]" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
