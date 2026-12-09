import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  Building,
  CalendarCheck,
  ClipboardCheck,
  Microscope,
  Globe,
  Compass,
  GraduationCap,
  HeartHandshake,
  School,
  Award,
  UserCheck,
  Building2,
  Globe2,
  Sparkles,
} from "lucide-react";
import { images } from "../../../../models/aboutData";
import waenEmblem from "../assets/waen-emblem.png";

// 8 Core Services
const coreServicesList = [
  // Left 4 (stacked vertically)
  {
    id: "cs-1",
    pillar: "01",
    title: "Western Australian Curriculum Implementation & Support",
    icon: BookOpen,
    desc: "End-to-end guidance, scope and sequence alignment, and direct classroom delivery support across partner schools in liaison with SCSA.",
    accent: "from-[#6E308F] to-[#9333EA]",
    side: "left",
  },
  {
    id: "cs-2",
    pillar: "02",
    title: "Teacher Training & Professional Development",
    icon: Users,
    desc: "Continuous professional development upskilling educators in modern inquiry pedagogy and Western Australian standards in liaison with SCSA.",
    accent: "from-[#7C3AED] to-[#A855F7]",
    side: "left",
  },
  {
    id: "cs-3",
    pillar: "03",
    title: "Assessment & Reporting Support",
    icon: ClipboardCheck,
    desc: "Standardized evaluation frameworks, assessment rubrics, and diagnostic reporting aligned with SCSA benchmarks.",
    accent: "from-[#6E308F] to-[#8A57A6]",
    side: "left",
  },
  {
    id: "cs-4",
    pillar: "04",
    title: "International Education Partnerships",
    icon: Globe,
    desc: "Strategic bilateral alliances connecting Pakistani educational institutions with Western Australian bodies.",
    accent: "from-[#5B1E7A] to-[#7B28A4]",
    side: "left",
  },
  // Right 4 (stacked vertically)
  {
    id: "cs-5",
    pillar: "05",
    title: "School Academic Consultancy",
    icon: Building,
    desc: "Comprehensive institutional diagnostics, readiness audits, accreditation guidance, and academic governance.",
    accent: "from-[#6E308F] to-[#9333EA]",
    side: "right",
  },
  {
    id: "cs-6",
    pillar: "06",
    title: "Curriculum Planning & Alignment",
    icon: CalendarCheck,
    desc: "Structuring curricula to seamlessly meet Western Australian standards while respecting national local contexts.",
    accent: "from-[#7C3AED] to-[#A855F7]",
    side: "right",
  },
  {
    id: "cs-7",
    pillar: "07",
    title: "Educational Research & Development",
    icon: Microscope,
    desc: "Evidence-based educational practices, publication of whitepapers, and contemporary pedagogical innovation.",
    accent: "from-[#6E308F] to-[#8A57A6]",
    side: "right",
  },
  {
    id: "cs-8",
    pillar: "08",
    title: "Student Guidance for Higher Education Pathways",
    icon: Compass,
    desc: "Direct university counseling connecting WACE qualifications with premier worldwide tertiary admission pathways.",
    accent: "from-[#5B1E7A] to-[#7B28A4]",
    side: "right",
  },
];

// 7 Target Audiences
const targetAudiencesList = [
  {
    id: "ta-1",
    name: "Students",
    role: "Primary beneficiaries of world-class WACE curriculum & recognized worldwide university pathways.",
    icon: GraduationCap,
  },
  {
    id: "ta-2",
    name: "Parents",
    role: "Families seeking globally accredited international schooling and seamless worldwide student mobility.",
    icon: HeartHandshake,
  },
  {
    id: "ta-3",
    name: "Schools",
    role: "Institutions adopting Western Australian standards, educational resources, and curriculum licenses.",
    icon: School,
  },
  {
    id: "ta-4",
    name: "Teachers",
    role: "Educators upskilling through certified Australian professional learning and pedagogical workshops.",
    icon: Award,
  },
  {
    id: "ta-5",
    name: "School Leaders",
    role: "Principals, headmasters, and trustees driving visionary academic transformation and governance.",
    icon: UserCheck,
  },
  {
    id: "ta-6",
    name: "Educational Institutions",
    role: "Colleges, training organizations, and boards engaging in curriculum twinning and dual-qualification models.",
    icon: Building2,
  },
  {
    id: "ta-7",
    name: "International Academic Partners",
    role: "Australian & worldwide university consortia fostering global articulation and cross-border education.",
    icon: Globe2,
  },
];

export default function CoreServicesAudienceSection() {
  const [activeService, setActiveService] = useState(null);
  const [activeAudience, setActiveAudience] = useState(null);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1: OUR CORE SERVICES (8 COMPREHENSIVE PILLARS)
          Full-width Constellation with Official WAEN Logo & Seamless Lines
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-6 sm:py-8 lg:py-10 relative overflow-hidden bg-[#FDFBFE] border-b border-[rgba(181,151,197,0.22)]">
        {/* Ambient Nebula Glows */}
        <div className="absolute top-1/4 left-1/3 w-[650px] h-[550px] bg-[#E9DDF0]/45 rounded-full blur-[140px] pointer-events-none -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[480px] bg-[#F5EFFB]/55 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
          {/* ── Section Header ── */}
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5 relative">
            {/* Title styled in user's royal purple color (#6E308F) */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 leading-tight">
              <span className="text-[#2E113C] drop-shadow-sm">Our Core</span>
              <span className="px-3.5 sm:px-4 py-0.5 sm:py-1 rounded-xl bg-[#6E308F] text-white shadow-[0_6px_16px_rgba(110,48,143,0.3)] border border-[#8A57A6]/40 text-lg sm:text-xl lg:text-2xl inline-block tracking-tight hover:scale-[1.02] transition-transform duration-300">
                Services
              </span>
            </h2>
          </div>

          {/* ── Desktop Hub-and-Spoke Constellation Diagram with Official WAEN Logo ── */}
          <div className="relative min-h-[460px] hidden lg:flex items-center justify-between max-w-[1360px] mx-auto px-2">
            {/* ── Left 4 Cards Column ── */}
            <div className="w-[340px] xl:w-[370px] flex flex-col justify-between h-[460px] z-20 shrink-0">
              {coreServicesList.slice(0, 4).map((service) => {
                const Icon = service.icon;
                const isHovered = activeService === service.id;
                return (
                  <motion.div
                    key={service.id}
                    onMouseEnter={() => setActiveService(service.id)}
                    onMouseLeave={() => setActiveService(null)}
                    whileHover={{ scale: 1.02, x: -3 }}
                    className={`relative p-2.5 sm:p-3 rounded-xl transition-all duration-300 cursor-pointer border-2 bg-gradient-to-br from-white via-[#FCFAFE] to-[#F7EEFB] ${
                      isHovered
                        ? "shadow-[0_8px_24px_rgba(110,48,143,0.22)] border-[#6E308F]"
                        : "border-[#E5D2F0] hover:border-[#6E308F] shadow-[0_2px_10px_rgba(110,48,143,0.05)]"
                    }`}
                  >
                    {/* Socket Notch on right border connecting to line */}
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#6E308F] border-2 border-white shadow-xs flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between mb-1">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-tr ${service.accent} text-white flex items-center justify-center shadow-xs`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[9px] font-black font-mono tracking-wider text-[#6E308F] bg-[#F3E8FF] px-2 py-0.5 rounded-full border border-[#D8BCE8]/60">
                        PILLAR {service.pillar}
                      </span>
                    </div>

                    <h4 className="text-[12px] sm:text-[12.5px] font-black text-[#2E113C] leading-snug line-clamp-1 group-hover:text-[#6E308F] transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-[10px] sm:text-[10.5px] text-[#554C5E] leading-snug line-clamp-2 mt-0.5">
                      {service.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* ── Center Area: Seamless SVG Lines + Official WAEN Logo ── */}
            <div className="flex-1 h-[460px] relative flex items-center justify-center mx-2">
              {/* SVG covering the exact space between the left and right cards */}
              <svg
                className="w-full h-full absolute inset-0 pointer-events-none z-10"
                viewBox="0 0 400 460"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <filter id="purpleLaserGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="purpleTendrilGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6E308F" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#8A57A6" stopOpacity="0.75" />
                    <stop offset="100%" stopColor="#6E308F" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* ── Left 4 Curves (Center Hub 200, 230 -> Exactly to X=0 touching Left Cards) ── */}
                {/* 1. Top-Left (Y=48) */}
                <path
                  id="tendril-left-1"
                  d="M 200 230 C 130 190, 60 60, 0 48"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-1" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="3.8s">
                    <mpath href="#tendril-left-1" />
                  </animateMotion>
                </circle>
                <circle cx="0" cy="48" r="4" fill="#6E308F" />

                {/* 2. Mid-Top Left (Y=169) */}
                <path
                  id="tendril-left-2"
                  d="M 200 230 C 130 210, 60 170, 0 169"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-2" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="3.5s">
                    <mpath href="#tendril-left-2" />
                  </animateMotion>
                </circle>
                <circle cx="0" cy="169" r="4" fill="#6E308F" />

                {/* 3. Mid-Bottom Left (Y=291) */}
                <path
                  id="tendril-left-3"
                  d="M 200 230 C 130 250, 60 290, 0 291"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-3" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="4s">
                    <mpath href="#tendril-left-3" />
                  </animateMotion>
                </circle>
                <circle cx="0" cy="291" r="4" fill="#6E308F" />

                {/* 4. Bottom-Left (Y=412) */}
                <path
                  id="tendril-left-4"
                  d="M 200 230 C 130 270, 60 400, 0 412"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-4" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="4.2s">
                    <mpath href="#tendril-left-4" />
                  </animateMotion>
                </circle>
                <circle cx="0" cy="412" r="4" fill="#6E308F" />

                {/* ── Right 4 Curves (Center Hub 200, 230 -> Exactly to X=400 touching Right Cards) ── */}
                {/* 5. Top-Right (Y=48) */}
                <path
                  id="tendril-right-5"
                  d="M 200 230 C 270 190, 340 60, 400 48"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-5" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="3.8s">
                    <mpath href="#tendril-right-5" />
                  </animateMotion>
                </circle>
                <circle cx="400" cy="48" r="4" fill="#6E308F" />

                {/* 6. Mid-Top Right (Y=169) */}
                <path
                  id="tendril-right-6"
                  d="M 200 230 C 270 210, 340 170, 400 169"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-6" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="3.5s">
                    <mpath href="#tendril-right-6" />
                  </animateMotion>
                </circle>
                <circle cx="400" cy="169" r="4" fill="#6E308F" />

                {/* 7. Mid-Bottom Right (Y=291) */}
                <path
                  id="tendril-right-7"
                  d="M 200 230 C 270 250, 340 290, 400 291"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-7" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="4s">
                    <mpath href="#tendril-right-7" />
                  </animateMotion>
                </circle>
                <circle cx="400" cy="291" r="4" fill="#6E308F" />

                {/* 8. Bottom-Right (Y=412) */}
                <path
                  id="tendril-right-8"
                  d="M 200 230 C 270 270, 340 400, 400 412"
                  stroke="url(#purpleTendrilGrad)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  opacity={activeService === "cs-8" ? "1" : "0.55"}
                />
                <circle r="4" fill="#6E308F" filter="url(#purpleLaserGlow)">
                  <animateMotion repeatCount="indefinite" dur="4.2s">
                    <mpath href="#tendril-right-8" />
                  </animateMotion>
                </circle>
                <circle cx="400" cy="412" r="4" fill="#6E308F" />
              </svg>

              {/* ── Center Official WAEN Brand Logo ── */}
              <div className="relative z-30 flex flex-col items-center justify-center">
                {/* Radial Glow and Rings */}
                <div className="absolute w-44 h-44 rounded-full bg-[#6E308F]/20 blur-2xl animate-pulse pointer-events-none" />
                <div
                  className="absolute w-36 h-36 rounded-full border-2 border-[#8A57A6]/35 animate-ping opacity-25 pointer-events-none"
                  style={{ animationDuration: "3.5s" }}
                />
                <div className="absolute w-40 h-40 rounded-full border border-[#6E308F]/20 animate-pulse pointer-events-none" />

                {/* Official WAEN High-Resolution Circular Emblem Logo */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-[3px] border-[#6E308F] shadow-[0_0_35px_rgba(110,48,143,0.45)] flex items-center justify-center p-2.5 cursor-pointer relative"
                >
                  <img
                    src={waenEmblem}
                    alt="WAEN Official Circular Emblem"
                    className="w-full h-full object-contain filter drop-shadow-xs select-none"
                    style={{ imageRendering: "auto" }}
                  />
                </motion.div>

                {/* Official Network Badge */}
                <span className="mt-2.5 px-3 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase bg-[#6E308F] text-white shadow-xs font-mono">
                  WAEN NETWORK
                </span>
              </div>
            </div>

            {/* ── Right 4 Cards Column ── */}
            <div className="w-[340px] xl:w-[370px] flex flex-col justify-between h-[460px] z-20 shrink-0">
              {coreServicesList.slice(4, 8).map((service) => {
                const Icon = service.icon;
                const isHovered = activeService === service.id;
                return (
                  <motion.div
                    key={service.id}
                    onMouseEnter={() => setActiveService(service.id)}
                    onMouseLeave={() => setActiveService(null)}
                    whileHover={{ scale: 1.02, x: 3 }}
                    className={`relative p-2.5 sm:p-3 rounded-xl transition-all duration-300 cursor-pointer border-2 bg-gradient-to-br from-white via-[#FCFAFE] to-[#F7EEFB] ${
                      isHovered
                        ? "shadow-[0_8px_24px_rgba(110,48,143,0.22)] border-[#6E308F]"
                        : "border-[#E5D2F0] hover:border-[#6E308F] shadow-[0_2px_10px_rgba(110,48,143,0.05)]"
                    }`}
                  >
                    {/* Socket Notch on left border connecting to line */}
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#6E308F] border-2 border-white shadow-xs flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between mb-1">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-tr ${service.accent} text-white flex items-center justify-center shadow-xs`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[9px] font-black font-mono tracking-wider text-[#6E308F] bg-[#F3E8FF] px-2 py-0.5 rounded-full border border-[#D8BCE8]/60">
                        PILLAR {service.pillar}
                      </span>
                    </div>

                    <h4 className="text-[12px] sm:text-[12.5px] font-black text-[#2E113C] leading-snug line-clamp-1 group-hover:text-[#6E308F] transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-[10px] sm:text-[10.5px] text-[#554C5E] leading-snug line-clamp-2 mt-0.5">
                      {service.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Friendly Grid for Core Services */}
          <div className="grid sm:grid-cols-2 gap-3.5 lg:hidden">
            {coreServicesList.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="p-4 rounded-xl bg-gradient-to-br from-white via-[#FAF5FF] to-[#F7EEFB] border border-[#E5D2F0] shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${service.accent} text-white flex items-center justify-center shadow-xs`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-black font-mono tracking-wider text-[#6E308F] bg-[#F3E8FF] px-2 py-0.5 rounded-full border border-[#D8BCE8]/60">
                      PILLAR {service.pillar}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-[#2E113C] leading-snug mb-1">
                    {service.title}
                  </h4>
                  <p className="text-[11px] text-[#554C5E] leading-relaxed line-clamp-2">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Badge */}
          <div className="flex justify-center mt-3 sm:mt-4">
            <span className="px-4 py-1 rounded-full text-[10px] sm:text-[11px] font-black text-[#6E308F] border border-[#D8BCE8] bg-white tracking-widest uppercase shadow-2xs">
              8 Comprehensive Pillars
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2: OUR TARGET AUDIENCE (7 EMPOWERED GROUPS)
          Dedicated Section with Flowing Conduits to GLOBAL MOBILITY
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-6 sm:py-8 lg:py-10 relative overflow-hidden bg-[#FAF7FD] border-b border-[rgba(181,151,197,0.22)]">
        {/* Ambient Glows */}
        <div className="absolute top-1/3 right-1/4 w-[550px] h-[450px] bg-[#EBE0F3]/40 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* ── Section Header ── */}
          <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5 relative">
            {/* Title */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#2E113C] tracking-tight flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 leading-tight mb-2">
              <span>Our Target</span>
              <span className="px-3.5 sm:px-4 py-0.5 sm:py-1 rounded-xl bg-[#6E308F] text-white shadow-[0_6px_16px_rgba(110,48,143,0.3)] border border-[#8A57A6]/40 text-lg sm:text-xl lg:text-2xl inline-block">
                Audience
              </span>
            </h2>
          </div>

          {/* ── Desktop Pipeline Layout ── */}
          <div className="relative min-h-[420px] hidden lg:flex items-center justify-between max-w-[1140px] mx-auto">
            {/* Left Column: 7 Audience Cards Stacked Vertically */}
            <div className="w-[390px] xl:w-[410px] flex flex-col justify-between h-[420px] z-20 shrink-0">
              {targetAudiencesList.map((item) => {
                const Icon = item.icon;
                const isHovered = activeAudience === item.id;
                return (
                  <motion.div
                    key={item.id}
                    onMouseEnter={() => setActiveAudience(item.id)}
                    onMouseLeave={() => setActiveAudience(null)}
                    whileHover={{ x: 5 }}
                    className={`py-1.5 px-3 rounded-xl flex items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                      isHovered
                        ? "bg-white shadow-[0_4px_16px_rgba(110,48,143,0.18)] border border-[#8A57A6]"
                        : "bg-white/80 hover:bg-white border border-[rgba(181,151,197,0.25)] shadow-2xs"
                    }`}
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#361547] text-white flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[12px] font-black text-[#2E113C] leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-[#6F6875] leading-tight mt-0.5 line-clamp-1">
                        {item.role}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Side: Sweeping SVG Conduits converging to GLOBAL MOBILITY Hub */}
            <div className="flex-1 h-[420px] relative ml-4 xl:ml-6">
              <svg
                className="w-full h-full absolute inset-0 pointer-events-none z-10"
                viewBox="0 0 520 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <filter id="packetGlowLarge" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* 7 Conduits converging at (440, 210) */}
                {/* 1. Students (Y = 23) */}
                <path
                  id="pipe-lg-1"
                  d="M 0 23 H 80 C 230 23, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-1" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="3.8s">
                      <mpath href="#pipe-lg-1" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 2. Parents (Y = 85) */}
                <path
                  id="pipe-lg-2"
                  d="M 0 85 H 95 C 230 85, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-2" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="4.2s">
                      <mpath href="#pipe-lg-2" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 3. Schools (Y = 148) */}
                <path
                  id="pipe-lg-3"
                  d="M 0 148 H 120 C 230 148, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-3" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="3.5s">
                      <mpath href="#pipe-lg-3" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 4. Teachers (Y = 210) - Center Straight Line */}
                <path
                  id="pipe-lg-4"
                  d="M 0 210 H 440"
                  stroke="#8A57A6"
                  strokeWidth="2.2"
                  opacity={activeAudience === "ta-4" ? "0.95" : "0.55"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="22" height="7" rx="3.5" fill="#A855F7" opacity="0.98">
                    <animateMotion repeatCount="indefinite" dur="3.2s">
                      <mpath href="#pipe-lg-4" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 5. School Leaders (Y = 272) */}
                <path
                  id="pipe-lg-5"
                  d="M 0 272 H 120 C 230 272, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-5" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="3.6s">
                      <mpath href="#pipe-lg-5" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 6. Educational Institutions (Y = 335) */}
                <path
                  id="pipe-lg-6"
                  d="M 0 335 H 95 C 230 335, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-6" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="4.1s">
                      <mpath href="#pipe-lg-6" />
                    </animateMotion>
                  </rect>
                </g>

                {/* 7. International Academic Partners (Y = 397) */}
                <path
                  id="pipe-lg-7"
                  d="M 0 397 H 80 C 230 397, 320 210, 440 210"
                  stroke="#8A57A6"
                  strokeWidth="1.8"
                  opacity={activeAudience === "ta-7" ? "0.9" : "0.45"}
                />
                <g filter="url(#packetGlowLarge)">
                  <rect width="20" height="6" rx="3" fill="#9333EA" opacity="0.95">
                    <animateMotion repeatCount="indefinite" dur="4.4s">
                      <mpath href="#pipe-lg-7" />
                    </animateMotion>
                  </rect>
                </g>
              </svg>

              {/* Destination Hub on the Right: GLOBAL MOBILITY */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center z-20">
                {/* Concentric Pulse Rings */}
                <div
                  className="absolute w-20 h-20 rounded-full border border-[#8A57A6]/40 animate-ping opacity-25 pointer-events-none"
                  style={{ animationDuration: "3s" }}
                />

                {/* Orb Button */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#2E113C] via-[#3E1652] to-[#551D70] border-2 border-[#8A57A6] flex items-center justify-center text-white shadow-[0_0_24px_rgba(110,48,143,0.45)] cursor-pointer"
                >
                  <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </motion.div>

                {/* Label Underneath */}
                <span className="block text-[10px] font-black text-[#2E113C] tracking-widest text-center mt-2 uppercase leading-tight font-mono">
                  GLOBAL
                  <br />
                  MOBILITY
                </span>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Friendly List for Target Audience */}
          <div className="space-y-2.5 lg:hidden">
            {targetAudiencesList.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-white border border-[rgba(181,151,197,0.3)] shadow-xs flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#361547] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#2E113C]">{item.name}</h4>
                    <p className="text-[11px] text-[#6F6875] leading-snug mt-0.5 line-clamp-1">{item.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Badge */}
          <div className="flex justify-center mt-3 sm:mt-4">
            <span className="px-4 py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-[#6E308F] border border-[#D8BCE8] bg-white tracking-widest uppercase shadow-2xs">
              7 Empowered Groups
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
